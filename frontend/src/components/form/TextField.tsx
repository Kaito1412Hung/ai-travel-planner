"use client";

import { Eye, EyeOff, type LucideIcon, WandSparkles } from "lucide-react";
import { type InputHTMLAttributes, type ReactNode, useState } from "react";
import { FIELD, Field, fieldBorder, ICON_TILE, TILE_FIELD } from "./Field";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  /** Icon đứng đầu ô */
  icon?: LucideIcon;
  /** Màu của icon, có thì icon nằm trong ô vuông màu nhạt */
  iconColor?: string;
  /** Nút nhỏ nằm ở cuối ô */
  end?: ReactNode;
  /** Có thì ô mật khẩu thêm nút Tạo giúp. Bấm xong mật khẩu hiện ra cho đọc */
  onGenerate?: () => void;
}

/** Ô nhập một dòng. type="password" thì có thêm nút hiện / ẩn */
export function TextField({
  name,
  label,
  hint,
  error,
  icon: Icon,
  iconColor,
  end,
  onGenerate,
  type = "text",
  ...input
}: TextFieldProps) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <Field name={name} label={label} hint={hint} error={error}>
      <div className="group relative">
        {Icon && iconColor && (
          <span
            className={`${ICON_TILE} top-1/2 -translate-y-1/2 ${iconColor}`}
          >
            <Icon size={17} aria-hidden />
          </span>
        )}
        {Icon && !iconColor && (
          <Icon
            size={18}
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-brand"
          />
        )}
        <input
          id={name}
          name={name}
          type={isPassword && visible ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? `${name}-note` : undefined}
          className={`${FIELD} ${fieldBorder(error)} ${isPassword ? (onGenerate ? "pr-40" : "pr-13") : ""} ${iconColor ? TILE_FIELD : Icon ? "pl-12" : ""} ${end ? "pr-38" : ""}`}
          {...input}
        />
        {end && (
          <div className="absolute top-1/2 right-2 -translate-y-1/2">{end}</div>
        )}
        {onGenerate && (
          <button
            type="button"
            onClick={() => {
              onGenerate();
              setVisible(true);
            }}
            className="absolute top-1/2 right-13 flex -translate-y-1/2 cursor-pointer items-center gap-1.5 rounded-lg bg-brand-soft px-2.5 py-1 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
          >
            <WandSparkles size={14} aria-hidden />
            Tạo giúp
          </button>
        )}
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-2 hover:text-ink"
          >
            {visible ? (
              <EyeOff size={20} aria-hidden />
            ) : (
              <Eye size={20} aria-hidden />
            )}
          </button>
        )}
      </div>
    </Field>
  );
}
