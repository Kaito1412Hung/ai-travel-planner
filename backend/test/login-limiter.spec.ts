import { LoginLimiter } from '../src/auth/login-limiter.js';

describe('LoginLimiter', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
  });
  afterEach(() => {
    vi.useRealTimers();
  });
  const minutes = (n: number) => vi.setSystemTime(Date.now() + n * 60_000);

  test('hết 15 phút → thử lại được, thông báo đếm ngược đúng', () => {
    const limiter = new LoginLimiter();
    for (let i = 0; i < 5; i++) limiter.attempt('1.1.1.1', 'a@x');
    minutes(10);
    expect(() => limiter.attempt('1.1.1.1', 'a@x')).toThrow(/đợi 5 phút/);
    minutes(5);
    expect(() => limiter.attempt('1.1.1.1', 'a@x')).not.toThrow();
  });

  test('đổi email liên tục → máy đó bị chặn sau 30 lần', () => {
    const limiter = new LoginLimiter();
    for (let i = 0; i < 30; i++) limiter.attempt('1.1.1.1', `nguoi${i}@x`);
    expect(() => limiter.attempt('1.1.1.1', 'nguoi-moi@x')).toThrow(/đợi 15 phút/);
    expect(() => limiter.attempt('2.2.2.2', 'nguoi-moi@x')).not.toThrow();
  });

  test('mỗi lần một máy khác nhau → email đó bị chặn sau 20 lần, email khác thì không', () => {
    const limiter = new LoginLimiter();
    for (let i = 0; i < 20; i++) limiter.attempt(`9.9.9.${i}`, 'a@x');
    expect(() => limiter.attempt('8.8.8.8', 'a@x')).toThrow(/đợi 15 phút/);
    expect(() => limiter.attempt('8.8.8.8', 'b@x')).not.toThrow();
  });

  test('đăng nhập đúng nhiều lần → không bao giờ bị chặn', () => {
    const limiter = new LoginLimiter();
    for (let i = 0; i < 100; i++) {
      limiter.attempt('1.1.1.1', 'a@x');
      limiter.success('1.1.1.1', 'a@x');
    }
    expect(() => limiter.attempt('1.1.1.1', 'a@x')).not.toThrow();
  });
});
