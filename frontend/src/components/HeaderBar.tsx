"use client";

import { useEffect, useState } from "react";

/**
 * Khung của thanh menu, luôn dính ở mép trên.
 * overlay: trang có ảnh lớn thì menu trong suốt nằm trên ảnh, cuộn xuống mới có nền trắng.
 * Bên trong muốn đổi màu theo thì dùng class group-data-clear/header:... (clear = đang trong suốt)
 */
export function HeaderBar({
  overlay,
  children,
}: {
  overlay: boolean;
  children: React.ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const update = () => setScrolled(window.scrollY > 60);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overlay]);

  const clear = overlay && !scrolled;
  return (
    <header
      data-clear={clear || undefined}
      className={`group/header inset-x-0 top-0 z-30 transition-colors duration-200 ${overlay ? "fixed" : "sticky"} ${clear ? "text-white" : "bg-white text-ink shadow-[0_1px_0_var(--color-line),0_6px_20px_rgb(13_43_45/0.08)]"}`}
    >
      {children}
    </header>
  );
}
