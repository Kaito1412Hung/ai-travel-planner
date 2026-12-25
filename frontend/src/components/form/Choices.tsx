import type { LucideIcon } from "lucide-react";

export interface Choice {
  value: string;
  label: string;
  /** Dòng giải thích nhỏ bên dưới */
  note?: string;
  icon?: LucideIcon;
}

/**
 * Các ô bấm để chọn. many: chọn được nhiều ô, không có thì chỉ chọn một.
 * Bên trong vẫn là radio / checkbox thật (bị ẩn) nên form tự gửi được và dùng bàn phím được.
 */
export function Choices({
  name,
  label,
  hint,
  choices,
  selected,
  many = false,
  error,
  className,
}: {
  name: string;
  label: string;
  hint?: string;
  choices: Choice[];
  selected: string[];
  many?: boolean;
  error?: string;
  /** Cách xếp các ô, ví dụ "grid-cols-4" */
  className: string;
}) {
  return (
    <fieldset>
      <legend className="font-semibold text-ink">{label}</legend>
      {hint && <p className="mt-0.5 text-sm">{hint}</p>}
      <div className={`mt-2 grid gap-2.5 ${className}`}>
        {choices.map(({ value, label: text, note, icon: Icon }) => (
          <label
            key={value}
            className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line px-4 py-3 text-ink transition-colors select-none hover:border-body/50 has-checked:border-brand has-checked:bg-brand-soft has-checked:text-brand has-focus-visible:ring-3 has-focus-visible:ring-brand/25"
          >
            <input
              type={many ? "checkbox" : "radio"}
              name={name}
              value={value}
              defaultChecked={selected.includes(value)}
              className="sr-only"
            />
            {Icon && <Icon size={20} aria-hidden className="shrink-0" />}
            <span>
              <span className="block font-medium">{text}</span>
              {note && <span className="block text-sm text-body">{note}</span>}
            </span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-sm text-danger">{error}</p>}
    </fieldset>
  );
}
