"use client";

import { Eye, EyeOff } from "lucide-react";
import { type InputHTMLAttributes, useState } from "react";
import { FIELD, Field, fieldBorder } from "./Field";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label: string;
  hint?: string;
  error?: string;
}

/** Ô nhập một dòng. type="password" thì có thêm nút hiện / ẩn */
export function TextField({
  name,
  label,
  hint,
  error,
  type = "text",
  ...input
}: TextFieldProps) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <Field name={name} label={label} hint={hint} error={error}>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={isPassword && visible ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? `${name}-note` : undefined}
          className={`${FIELD} ${fieldBorder(error)} ${isPassword ? "pr-13" : ""}`}
          {...input}
        />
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
