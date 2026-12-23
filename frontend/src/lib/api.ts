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

/** Gửi POST từ trình duyệt tới backend. Lỗi thì ném ApiError có câu báo tiếng Việt */
export async function apiPost<T>(path: string, body?: unknown): Promise<T> {
  let res: Response;
  let data: { message?: string; errors?: Record<string, string> } | null;
  try {
    res = await fetch(`/api/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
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
