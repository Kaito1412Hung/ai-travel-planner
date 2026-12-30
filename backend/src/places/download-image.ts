import { lookup as findAddress } from 'node:dns';
import http from 'node:http';
import https from 'node:https';
import { BlockList, isIP, type LookupFunction } from 'node:net';
import { BadRequestException } from '@nestjs/common';

const MAX_BYTES = 15 * 1024 * 1024;
const MAX_REDIRECTS = 4;
const TIMEOUT = 10_000;

/**
 * Địa chỉ trong máy và mạng nội bộ. Không chặn thì dán http://localhost:... là bắt backend đọc hộ
 * những thứ chỉ mình nó vào được (lỗi này tên là SSRF)
 */
const PRIVATE_V4 = new BlockList();
for (const [address, bits] of [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.0.0.0', 24],
  ['192.168.0.0', 16],
  ['198.18.0.0', 15],
  ['224.0.0.0', 3],
] as const)
  PRIVATE_V4.addSubnet(address, bits, 'ipv4');
/** IPv6 thì ngược lại: chỉ dải này là mạng công cộng, trừ 2002:: vì nó gói địa chỉ IPv4 bên trong */
const PUBLIC_V6 = new BlockList();
PUBLIC_V6.addSubnet('2000::', 3, 'ipv6');
const WRAPPED_V4 = new BlockList();
WRAPPED_V4.addSubnet('2002::', 16, 'ipv6');

export function isPublicAddress(address: string) {
  if (isIP(address) === 4) return !PRIVATE_V4.check(address, 'ipv4');
  return isIP(address) === 6 && PUBLIC_V6.check(address, 'ipv6') && !WRAPPED_V4.check(address, 'ipv6');
}

const BLOCKED = 'Không lấy được ảnh từ địa chỉ này';
const FAILED = 'Trang này không cho lấy ảnh. Lưu ảnh về máy rồi bấm Chọn ảnh từ máy';

/** Tải ảnh từ một địa chỉ bất kỳ trên mạng. allowed: chỉ đổi lúc test, vì máy chủ giả nằm ở 127.0.0.1 */
export async function downloadImage(link: string, allowed = isPublicAddress) {
  const signal = AbortSignal.timeout(TIMEOUT); // tính chung cho mọi lần chuyển hướng
  let url = new URL(link);
  for (let step = 0; step <= MAX_REDIRECTS; step++) {
    const res = await open(url, allowed, signal);
    const next = res.headers.location;
    if (next && res.statusCode! >= 300 && res.statusCode! < 400) {
      res.destroy();
      if (!URL.canParse(next, url)) break;
      url = new URL(next, url);
      continue;
    }
    if (res.statusCode !== 200) {
      res.destroy();
      break;
    }
    if (res.headers['content-type']?.startsWith('text/')) {
      res.destroy();
      throw new BadRequestException(
        'Đây là địa chỉ trang web, chưa phải ảnh. Bấm chuột phải vào ảnh, chọn Sao chép địa chỉ hình ảnh',
      );
    }
    return read(res);
  }
  throw new BadRequestException(FAILED);
}

function open(url: URL, allowed: (address: string) => boolean, signal: AbortSignal) {
  const host = url.hostname.replace(/^\[|\]$/g, ''); // [::1] → ::1
  if (!/^https?:$/.test(url.protocol) || (isIP(host) && !allowed(host))) throw new BadRequestException(BLOCKED);

  // Kiểm tra ngay lúc kết nối, trên đúng địa chỉ sắp dùng: tên miền lạ vẫn có thể trỏ về 127.0.0.1
  const lookup: LookupFunction = (name, options, done) =>
    findAddress(name, { ...options, all: true }, (err, found) => {
      if (err) return done(err, '');
      if (!found.length || !found.every(({ address }) => allowed(address))) return done(new Error(BLOCKED), '');
      if (options.all) done(null, found);
      else done(null, found[0]!.address, found[0]!.family);
    });

  return new Promise<http.IncomingMessage>((resolve, reject) => {
    const headers = { Accept: 'image/*,*/*;q=0.8', 'User-Agent': 'Mozilla/5.0 (compatible; ImageFetcher/1.0)' };
    (url.protocol === 'https:' ? https : http)
      .get(url, { lookup, signal, headers }, resolve)
      .on('error', () => reject(new BadRequestException(FAILED)));
  });
}

async function read(res: http.IncomingMessage) {
  const parts: Buffer[] = [];
  let size = 0;
  try {
    for await (const part of res as AsyncIterable<Buffer>) {
      size += part.length;
      if (size > MAX_BYTES) break; // thoát vòng lặp là ngắt kết nối luôn
      parts.push(part);
    }
  } catch {
    throw new BadRequestException(FAILED);
  }
  if (size > MAX_BYTES) throw new BadRequestException('Ảnh này nặng quá 15MB, hãy chọn ảnh khác');
  return Buffer.concat(parts);
}
