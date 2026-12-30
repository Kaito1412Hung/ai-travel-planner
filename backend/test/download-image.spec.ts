import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { downloadImage, isPublicAddress } from '../src/places/download-image.js';

describe('Tải ảnh từ link', () => {
  let server: Server;
  let base: string;
  const anywhere = () => true; // máy chủ giả nằm ở 127.0.0.1, lúc chạy thật thì địa chỉ này bị chặn
  const image = Buffer.from([0xff, 0xd8, 0xff, 1]);

  beforeAll(async () => {
    server = createServer((req, res) => {
      if (req.url === '/anh.jpg') res.writeHead(200, { 'Content-Type': 'image/jpeg' }).end(image);
      else if (req.url === '/chuyen') res.writeHead(302, { Location: '/anh.jpg' }).end();
      else if (req.url === '/vong') res.writeHead(302, { Location: '/vong' }).end();
      else if (req.url === '/file') res.writeHead(302, { Location: 'file:///etc/passwd' }).end();
      else if (req.url === '/trang') res.writeHead(200, { 'Content-Type': 'text/html' }).end('<html>');
      else if (req.url === '/nang')
        res.writeHead(200, { 'Content-Type': 'image/png' }).end(Buffer.alloc(16 * 1024 ** 2));
      else res.writeHead(403).end();
    });
    await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterAll(() => server.close());

  test('lấy đúng ảnh, kể cả khi bị chuyển sang địa chỉ khác', async () => {
    expect(await downloadImage(`${base}/anh.jpg`, anywhere)).toEqual(image);
    expect(await downloadImage(`${base}/chuyen`, anywhere)).toEqual(image);
  });

  test.each([
    ['/cam', /không cho lấy ảnh/],
    ['/vong', /không cho lấy ảnh/],
    ['/file', /Không lấy được ảnh/],
    ['/trang', /chưa phải ảnh/],
    ['/nang', /quá 15MB/],
  ])('%s → báo lỗi', async (path, message) => {
    await expect(downloadImage(base + path, anywhere)).rejects.toThrow(message);
  });

  test('link trỏ vào trong máy → bị chặn, kể cả qua tên miền', async () => {
    const port = new URL(base).port;
    for (const host of ['127.0.0.1', 'localhost', '[::1]', '[::ffff:127.0.0.1]', '2130706433', '0x7f.1'])
      await expect(downloadImage(`http://${host}:${port}/anh.jpg`)).rejects.toThrow(/lấy (được )?ảnh/);
  });

  test('chuyển hướng vào trong máy → cũng bị chặn', async () => {
    let first = true; // chỉ cho qua lần đầu, như thể trang đầu nằm ngoài mạng
    const onlyFirst = () => first && !(first = false);
    await expect(downloadImage(`${base}/chuyen`, onlyFirst)).rejects.toThrow(/Không lấy được ảnh/);
  });

  test('phân biệt địa chỉ công cộng và nội bộ', () => {
    for (const address of ['8.8.8.8', '172.32.0.1', '2404:6800:4005::1']) expect(isPublicAddress(address)).toBe(true);
    for (const address of [
      '10.0.0.1',
      '172.16.5.5',
      '192.168.1.1',
      '169.254.169.254',
      '0.0.0.0',
      '255.255.255.255',
      '::1',
      'fe80::1',
      'fd00::1',
      '::ffff:10.0.0.1',
      '2002:7f00:1::',
      'khong-phai-ip',
    ])
      expect(isPublicAddress(address)).toBe(false);
  });
});
