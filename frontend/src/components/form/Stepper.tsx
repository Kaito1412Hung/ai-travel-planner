"use client";

import { Minus, Plus } from "lucide-react";
import { Field } from "./Field";

const BUTTON =
  "grid size-11 cursor-pointer place-items-center rounded-full border border-line text-ink transition-colors hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:border-line disabled:text-body/40";

/** Chọn số bằng nút trừ, nút cộng */
export function Stepper({
  name,
  label,
  unit,
  min,
  max,
  value,
  onChange,
  error,
}: {
  name: string;
  label: string;
  /** Tên thứ đang đếm, đọc cho người dùng trình đọc màn hình: "Thêm 1 người" */
  unit: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  error?: string;
}) {
  return (
    <Field name={name} label={label} error={error}>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Bớt 1 ${unit}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className={BUTTON}
        >
          <Minus size={18} aria-hidden />
        </button>
        <input
          id={name}
          name={name}
          value={value}
          readOnly
          aria-invalid={Boolean(error)}
          className="w-10 rounded-lg text-center text-lg font-semibold text-ink outline-none"
        />
        <button
          type="button"
          aria-label={`Thêm 1 ${unit}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className={BUTTON}
        >
          <Plus size={18} aria-hidden />
        </button>
      </div>
    </Field>
  );
}
