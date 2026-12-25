"use client";

import { Heart } from "lucide-react";
import { useSyncExternalStore } from "react";

const KEY = "dia-diem-da-thich";
const CHANGED = "dia-diem-da-thich-doi";

function read(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return []; // trình duyệt chặn lưu, hoặc dữ liệu bị sửa hỏng
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onChange); // đổi ở tab khác
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Nút tim. className: cỡ và màu nền. Tạm lưu trong trình duyệt này, khi backend có phần yêu thích thì lưu theo tài khoản */
export function LikeButton({
  place,
  className = "size-9 bg-white/90",
}: {
  place: string;
  className?: string;
}) {
  const liked = useSyncExternalStore(
    subscribe,
    () => read().includes(place),
    () => false,
  );

  function toggle() {
    const others = read().filter((name) => name !== place);
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify(liked ? others : [...others, place]),
      );
    } catch {
      return;
    }
    window.dispatchEvent(new Event(CHANGED));
  }

  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={`Thích ${place}`}
      onClick={toggle}
      className={`grid cursor-pointer place-items-center rounded-full text-ink hover:bg-white ${className}`}
    >
      <Heart
        size={19}
        aria-hidden
        className={liked ? "fill-heart stroke-heart" : ""}
      />
    </button>
  );
}
