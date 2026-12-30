/** Lỗi backend trả về: message để hiện chung, errors là lỗi của từng ô nhập */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly errors: Record<string, string> = {},
  ) {
    super(message);
  }
}

const NO_CONNECTION = "Không kết nối được máy chủ, vui lòng thử lại sau";

/** Gọi backend từ trình duyệt. Lỗi thì ném ApiError có câu báo tiếng Việt */
async function send<T>(
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
  path: string,
  body?: unknown,
  /** Kết quả là một tấm ảnh thay vì JSON. Báo lỗi thì vẫn là JSON */
  asBlob = false,
): Promise<T> {
  const isFile = body instanceof FormData; // gửi file: trình duyệt tự ghi Content-Type
  let res: Response;
  let data: { message?: string; errors?: Record<string, string> } | null;
  try {
    res = await fetch(`/api/${path}`, {
      method,
      headers: isFile ? undefined : { "Content-Type": "application/json" },
      body: body === undefined || isFile ? body : JSON.stringify(body),
    });
    if (asBlob && res.ok) return (await res.blob()) as T;
    data = await res.json();
  } catch {
    throw new ApiError(NO_CONNECTION); // mất mạng, hoặc backend tắt nên trả về không phải JSON
  }
  if (!res.ok)
    throw new ApiError(
      res.status >= 500 ? NO_CONNECTION : (data?.message ?? NO_CONNECTION),
      data?.errors,
    );
  return data as T;
}

export const apiGet = <T>(path: string) => send<T>("GET", path);
export const apiPost = <T>(path: string, body?: unknown) =>
  send<T>("POST", path, body);
export const apiPostForBlob = (path: string, body: unknown) =>
  send<Blob>("POST", path, body, true);
export const apiPut = <T>(path: string, body: unknown) =>
  send<T>("PUT", path, body);
export const apiPatch = <T>(path: string, body: unknown) =>
  send<T>("PATCH", path, body);
export const apiDelete = <T>(path: string) => send<T>("DELETE", path);
