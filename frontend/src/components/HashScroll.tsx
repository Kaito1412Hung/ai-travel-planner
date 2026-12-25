"use client";

import { useEffect } from "react";

/**
 * Bấm lại link của mục đang mở (địa chỉ đã là /#chuyen-di, rồi kéo lên và bấm lần nữa)
 * thì Next.js không làm gì vì địa chỉ không đổi. Phần này trượt tới mục đó giúp
 */
export function HashScroll() {
  useEffect(() => {
    function onClick({ target }: MouseEvent) {
      const link = (target as Element).closest<HTMLAnchorElement>(
        "a[href*='#']",
      );
      if (link?.href === window.location.href)
        document.getElementById(link.hash.slice(1))?.scrollIntoView();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
