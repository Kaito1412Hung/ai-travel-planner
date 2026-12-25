"use client";

import { Check, Share2 } from "lucide-react";
import { useState } from "react";

/** Nút chia sẻ: chép địa chỉ trang để dán vào Zalo, Messenger */
export function ShareButton() {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setResult("copied");
    } catch {
      setResult("failed"); // trình duyệt không cho chép
    }
    window.setTimeout(() => setResult(null), 3000);
  }

  return (
    <div className="flex items-center gap-3">
      <span role="status" className="text-sm font-medium">
        {result === "copied" && "Đã chép link"}
        {result === "failed" && "Chưa chép được, bạn chép ở thanh địa chỉ nhé"}
      </span>
      <button
        type="button"
        aria-label="Chép link trang này"
        onClick={copy}
        className="grid size-12 cursor-pointer place-items-center rounded-full bg-white text-ink hover:text-brand"
      >
        {result === "copied" ? (
          <Check size={21} aria-hidden />
        ) : (
          <Share2 size={21} aria-hidden />
        )}
      </button>
    </div>
  );
}
