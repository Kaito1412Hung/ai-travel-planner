import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import type { User, UserWithSecrets } from '../users/user.types.js';
import { UsersService } from '../users/users.service.js';
import type { ChangePasswordDto } from '../profile/profile.schema.js';
import type { LoginDto, RegisterDto } from './auth.schema.js';
import { LoginLimiter } from './login-limiter.js';
import { BCRYPT_ROUNDS, hashPassword } from './password.js';

/** Mật khẩu băm giả, để email không tồn tại cũng mất thời gian như email có thật (không đoán được ai có tài khoản) */
const FAKE_HASH = bcrypt.hashSync('mat-khau-gia', BCRYPT_ROUNDS);

/** Nội dung ghi trong vé đăng nhập: v là token_version, dùng để huỷ vé cũ */
interface TokenPayload {
  sub: number;
  v: number;
}

function toPublic({ passwordHash: _hash, tokenVersion: _version, ...user }: UserWithSecrets): User {
  return user;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
    private readonly limiter: LoginLimiter,
  ) {}

  async register(data: RegisterDto) {
    const passwordHash = await hashPassword(data.password);
    const user = await this.users.create({ name: data.name, email: data.email, passwordHash });
    if (!user) {
      throw new ConflictException({ message: 'Email này đã được đăng ký', errors: { email: 'Email đã được đăng ký' } });
    }
    return this.openSession(user);
  }

  async login(data: LoginDto, ip: string) {
    this.limiter.attempt(ip, data.email); // sai quá nhiều lần thì dừng ở đây, trả 429
    const user = await this.users.findByEmail(data.email);
    const matched = await bcrypt.compare(data.password, user?.passwordHash ?? FAKE_HASH);
    // Sai email hay sai mật khẩu đều báo giống nhau, không cho biết email nào có thật
    if (!user?.passwordHash || !matched) throw new UnauthorizedException('Email hoặc mật khẩu không đúng');
    this.limiter.success(ip, data.email);
    // Đúng mật khẩu rồi mới báo, để người lạ không dò được tài khoản nào bị khoá
    if (user.lockedAt) throw new ForbiddenException('Tài khoản của bạn đã bị khoá');
    return this.openSession(user);
  }

  /** Đổi mật khẩu xong mọi vé cũ hết dùng được, trả vé mới cho thiết bị đang dùng */
  async changePassword(me: User, data: ChangePasswordDto, ip: string) {
    this.limiter.attempt(ip, me.email); // ai mượn máy đang đăng nhập cũng không ngồi dò mật khẩu cũ được
    const user = await this.users.findById(me.id);
    if (!user?.passwordHash || !(await bcrypt.compare(data.currentPassword, user.passwordHash))) {
      const message = 'Mật khẩu hiện tại không đúng';
      throw new BadRequestException({ message, errors: { currentPassword: message } });
    }
    this.limiter.success(ip, me.email);
    const updated = await this.users.changePassword(me.id, await hashPassword(data.newPassword));
    if (!updated) throw new UnauthorizedException('Bạn cần đăng nhập');
    return (await this.openSession(updated)).token;
  }

  /** Vé mới theo token_version hiện tại, cho người vừa làm vé cũ của chính mình hết dùng được */
  async renewToken(userId: number) {
    const user = await this.users.findById(userId);
    if (!user) throw new UnauthorizedException('Bạn cần đăng nhập');
    return (await this.openSession(user)).token;
  }

  /** Đăng xuất mọi thiết bị: tăng token_version thì mọi vé đã phát trước đó đều sai số */
  async logoutAll(userId: number) {
    await this.users.increaseTokenVersion(userId);
  }

  /** Đọc vé → trả người dùng, hoặc null nếu vé giả / hết hạn / đã bị huỷ, hoặc tài khoản bị khoá */
  async verifyToken(token: string): Promise<User | null> {
    let payload: TokenPayload;
    try {
      payload = await this.jwt.verifyAsync<TokenPayload>(token);
    } catch {
      return null;
    }
    const user = await this.users.findById(payload.sub);
    return user && !user.lockedAt && user.tokenVersion === payload.v ? toPublic(user) : null;
  }

  private async openSession(user: UserWithSecrets) {
    const payload: TokenPayload = { sub: user.id, v: user.tokenVersion };
    return { user: toPublic(user), token: await this.jwt.signAsync(payload) };
  }
}
