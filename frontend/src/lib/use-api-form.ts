"use client";

import {
  type FormEvent,
  type SubmitEvent,
  useEffect,
  useRef,
  useState,
} from "react";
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
  const [fixed, setFixed] = useState<string[]>([]); // ô bị báo lỗi mà người dùng đã sửa
  const [done, setDone] = useState("");
  const sending = useRef(false);
  const element = useRef<HTMLFormElement>(null);

  // Có lỗi thì đưa con trỏ tới ô sai đầu tiên, form dài cũng tự cuộn tới
  useEffect(() => {
    if (error)
      element.current
        ?.querySelector<HTMLElement>(
          '[aria-invalid="true"], [data-invalid="true"]',
        )
        ?.focus();
  }, [error]);

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // không để trình duyệt tự tải lại trang
    if (sending.current) return; // bấm nút hai lần thật nhanh thì chỉ gửi một lần
    sending.current = true;
    const form = event.currentTarget;
    element.current = form;
    setPending(true);
    setError(null);
    setFixed([]);
    setDone("");
    try {
      setDone(await send(Object.fromEntries(new FormData(form)), form));
    } catch (err) {
      setError(err as ApiError);
    }
    sending.current = false;
    setPending(false);
  }

  /** Ô này vừa được sửa: bỏ câu báo lỗi cũ của nó */
  const clearErrors = (...names: string[]) =>
    setFixed((old) => [...old, ...names]);

  const allErrors = error?.errors ?? {};
  const errors: Record<string, string> = Object.fromEntries(
    Object.entries(allErrors).filter(([name]) => !fixed.includes(name)),
  );
  return {
    onSubmit,
    /** Sửa tiếp thì bỏ câu "Đã lưu" cũ đi, vì phần mới sửa chưa được lưu */
    onChange: (event: FormEvent<HTMLFormElement>) => {
      setDone("");
      clearErrors((event.target as HTMLInputElement).name);
    },
    clearErrors,
    pending,
    errors,
    /** Lỗi chung, không thuộc ô nào */
    message: error && Object.keys(allErrors).length === 0 ? error.message : "",
    done,
  };
}
