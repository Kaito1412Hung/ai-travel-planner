"use client";

import { type SubmitEvent, useEffect, useRef, useState } from "react";
import { ApiError } from "./api";

type Values = Record<string, FormDataEntryValue>;

/**
 * Phần giống nhau của các form: gửi đi, chờ, nhận lỗi từng ô, báo đã xong.
 * send: việc cần làm với dữ liệu trong form, trả về câu báo thành công.
 */
export function useApiForm(
  send: (values: Values, form: HTMLFormElement) => Promise<string>,
) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [done, setDone] = useState("");
  const element = useRef<HTMLFormElement>(null);

  // Có lỗi thì đưa con trỏ tới ô sai đầu tiên, form dài cũng tự cuộn tới
  useEffect(() => {
    if (error)
      element.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
  }, [error]);

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // không để trình duyệt tự tải lại trang
    const form = event.currentTarget;
    element.current = form;
    setPending(true);
    setError(null);
    setDone("");
    try {
      setDone(await send(Object.fromEntries(new FormData(form)), form));
    } catch (err) {
      setError(err as ApiError);
    }
    setPending(false);
  }

  const errors = error?.errors ?? {};
  return {
    onSubmit,
    /** Sửa tiếp thì bỏ câu "Đã lưu" cũ đi, vì phần mới sửa chưa được lưu */
    onChange: () => setDone(""),
    pending,
    errors,
    /** Lỗi chung, không thuộc ô nào */
    message: error && Object.keys(errors).length === 0 ? error.message : "",
    done,
  };
}
