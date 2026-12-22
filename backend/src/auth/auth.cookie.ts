import type { CookieOptions } from 'express';
import { isProduction } from '../config/env.js';

/** Đặt tên khác Hưng Café (token): cookie trên localhost dùng chung cho mọi cổng, trùng tên là đè nhau */
export const AUTH_COOKIE = 'travel_token';
export const SESSION_DAYS = 7;

const base: CookieOptions = {
  httpOnly: true, // JavaScript trên trang không đọc được → bị chèn mã độc cũng không lấy được vé
  secure: isProduction, // web thật: chỉ gửi qua https
  sameSite: 'lax', // web khác không tự gửi POST kèm vé của mình được (chống CSRF)
  path: '/',
};

export const setCookieOptions: CookieOptions = { ...base, maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000 };
export const clearCookieOptions = base;
