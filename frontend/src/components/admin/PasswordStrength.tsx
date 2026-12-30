"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { PASSWORD_LEVELS, passwordLevel } from "@/lib/password";

/** Màu của từng mức, từ Quá ngắn tới Mạnh */
const COLORS = ["", "bg-danger", "bg-accent", "bg-sky", "bg-green"];

/** Dòng dưới ô mật khẩu mới: thanh độ mạnh và nút chép để gửi cho người đó */
export function PasswordStrength({ password }: { password: string }) {
  const [copied, setCopied] = useState(""); // mật khẩu vừa chép, gõ khác đi thì nút trở lại như cũ
  const level = passwordLevel(password);
  const isCopied = copied === password;
  const Icon = isCopied ? Check : Copy;
  return (
    <div className="mt-2 flex items-center gap-3 text-sm">
      <div aria-hidden className="flex flex-1 gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`h-1.5 flex-1 rounded-full transition-colors ${step <= level ? COLORS[level] : "bg-line"}`}
          />
        ))}
      </div>
      <span className="w-17 font-medium text-ink">
        {PASSWORD_LEVELS[level]}
      </span>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(password);
          setCopied(password);
        }}
        className="flex cursor-pointer items-center gap-1.5 font-semibold text-brand hover:text-brand-hover"
      >
        <Icon size={15} aria-hidden />
        {isCopied ? "Đã chép" : "Sao chép"}
      </button>
    </div>
  );
}
