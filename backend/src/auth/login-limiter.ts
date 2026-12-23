import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

const WINDOW_MS = 15 * 60 * 1000;
const CLEAN_WHEN_OVER = 1000;

/** Số lần sai tối đa trong 15 phút */
const LIMITS = {
  /** Một máy thử một email */
  pair: 5,
  /** Một máy thử mọi email: không đổi email liên tục để dò tiếp được */
  ip: 30,
  /** Một email bị thử từ mọi máy: dùng nhiều máy hay giả IP cũng không qua được */
  email: 20,
};

interface Counter {
  count: number;
  resetAt: number;
}

/**
 * Chặn dò mật khẩu: đếm số lần sai trong 15 phút, quá thì trả 429.
 * Mức theo "máy + email" chặt hơn mức theo email, để vài lần nhập sai của người lạ không khoá tài khoản của mình.
 * Số đếm nằm trong bộ nhớ: đủ cho 1 server, khởi động lại là đếm lại từ đầu.
 */
@Injectable()
export class LoginLimiter {
  private readonly counters = new Map<string, Counter>();

  /** Gọi TRƯỚC khi so mật khẩu. Tính luôn 1 lần, nên gửi 100 yêu cầu cùng lúc cũng không lọt */
  attempt(ip: string, email: string) {
    if (this.counters.size > CLEAN_WHEN_OVER) this.removeExpired();
    const checks = [
      { counter: this.current(`pair|${ip}|${email}`), max: LIMITS.pair },
      { counter: this.current(`ip|${ip}`), max: LIMITS.ip },
      { counter: this.current(`email|${email}`), max: LIMITS.email },
    ];

    const blocked = checks.filter(({ counter, max }) => counter.count >= max);
    if (blocked.length) {
      const until = Math.max(...blocked.map(({ counter }) => counter.resetAt));
      const minutes = Math.ceil((until - Date.now()) / 60_000);
      throw new HttpException(
        `Bạn thử sai quá nhiều lần, vui lòng đợi ${minutes} phút rồi thử lại`,
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    for (const { counter } of checks) counter.count++;
  }

  /** Đăng nhập đúng: xoá số lần sai của máy này với email này, và trả lại lượt vừa tính ở 2 mức kia */
  success(ip: string, email: string) {
    this.counters.delete(`pair|${ip}|${email}`);
    for (const key of [`ip|${ip}`, `email|${email}`]) {
      const counter = this.counters.get(key);
      if (counter && counter.count > 0) counter.count--;
    }
  }

  private current(key: string) {
    let counter = this.counters.get(key);
    if (!counter || counter.resetAt <= Date.now()) {
      counter = { count: 0, resetAt: Date.now() + WINDOW_MS };
      this.counters.set(key, counter);
    }
    return counter;
  }

  private removeExpired() {
    for (const [key, counter] of this.counters) {
      if (counter.resetAt <= Date.now()) this.counters.delete(key);
    }
  }
}
