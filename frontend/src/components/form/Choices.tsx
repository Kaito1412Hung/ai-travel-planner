import { Check, type LucideIcon } from "lucide-react";

export interface Choice {
  value: string;
  label: string;
  /** Dòng giải thích nhỏ bên dưới */
  note?: string;
  icon?: LucideIcon;
  /** Màu khi được chọn, không ghi là màu chính của web */
  tone?: keyof typeof TONES;
}

const TONES = {
  brand:
    "has-checked:border-brand has-checked:bg-brand-soft has-checked:text-brand",
  green:
    "has-checked:border-green has-checked:bg-green/10 has-checked:text-green",
  danger:
    "has-checked:border-danger has-checked:bg-danger/10 has-checked:text-danger",
};

/**
 * Các ô bấm để chọn. many: chọn được nhiều ô, không có thì chỉ chọn một.
 * Bên trong vẫn là radio / checkbox thật (bị ẩn) nên form tự gửi được và dùng bàn phím được.
 */
export function Choices({
  name,
  label,
  hideLabel,
  hint,
  choices,
  selected,
  onPick,
  many = false,
  disabled,
  mark = false,
  error,
  className,
}: {
  name: string;
  label: string;
  /** Phía trên đã ghi tên rồi: giấu nhãn đi, máy đọc màn hình vẫn đọc được */
  hideLabel?: boolean;
  hint?: string;
  choices: Choice[];
  selected: string[];
  /** Nơi gọi tự giữ danh sách đang chọn. Không có thì ô tự nhớ, selected chỉ là lúc đầu */
  onPick?: (value: string, on: boolean) => void;
  many?: boolean;
  /** Chỉ để xem, không bấm được và form không gửi ô này */
  disabled?: boolean;
  /** Ô được chọn có dấu tích bên phải, icon (nếu có) nằm trong ô vuông nhỏ */
  mark?: boolean;
  error?: string;
  /** Cách xếp các ô, ví dụ "grid-cols-4" */
  className: string;
}) {
  return (
    <fieldset disabled={disabled}>
      <legend className={hideLabel ? "sr-only" : "font-semibold text-ink"}>
        {label}
      </legend>
      {hint && <p className="mt-0.5 text-sm">{hint}</p>}
      <div className={`mt-2 grid gap-2.5 ${className}`}>
        {choices.map(
          ({ value, label: text, note, icon: Icon, tone = "brand" }) => (
            <label
              key={value}
              className={`group flex cursor-pointer items-center gap-3 rounded-xl border border-line ${mark && Icon ? "p-2.5 pr-4" : "px-4 py-3"} text-ink transition-colors select-none hover:border-body/50 has-disabled:cursor-not-allowed has-disabled:opacity-60 has-disabled:hover:border-line has-focus-visible:ring-3 has-focus-visible:ring-brand/25 ${TONES[tone]}`}
            >
              <input
                type={many ? "checkbox" : "radio"}
                name={name}
                value={value}
                {...(onPick
                  ? {
                      checked: selected.includes(value),
                      onChange: (e) => onPick(value, e.target.checked),
                    }
                  : { defaultChecked: selected.includes(value) })}
                className="sr-only"
              />
              {Icon && (
                <span
                  className={`shrink-0 ${mark ? "grid size-9 place-items-center rounded-lg bg-field text-body transition-colors group-has-checked:bg-current group-has-checked:text-inherit" : ""}`}
                >
                  <Icon
                    size={mark ? 18 : 20}
                    aria-hidden
                    className={mark ? "group-has-checked:text-white" : ""}
                  />
                </span>
              )}
              <span>
                <span className="block font-medium">{text}</span>
                {note && (
                  <span className="block text-sm text-body">{note}</span>
                )}
              </span>
              {mark && (
                <span className="ml-auto grid size-5.5 shrink-0 place-items-center rounded-full border border-line transition-colors group-has-checked:border-current group-has-checked:bg-current">
                  <Check
                    size={13}
                    strokeWidth={3.5}
                    aria-hidden
                    className="text-white"
                  />
                </span>
              )}
            </label>
          ),
        )}
      </div>
      {error && <p className="mt-1.5 text-sm text-danger">{error}</p>}
    </fieldset>
  );
}
