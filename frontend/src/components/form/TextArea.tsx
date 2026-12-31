import type { LucideIcon } from "lucide-react";
import type { TextareaHTMLAttributes } from "react";
import { FIELD, Field, fieldBorder, ICON_TILE, TILE_FIELD } from "./Field";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  label: string;
  hideLabel?: boolean;
  /** Gõ nhiều thì ô tự cao ra */
  grow?: boolean;
  hint?: string;
  error?: string;
  /** Icon đứng đầu dòng thứ nhất */
  icon?: LucideIcon;
  /** Màu của icon, có thì icon nằm trong ô vuông màu nhạt */
  iconColor?: string;
  /** Đếm số chữ ở góc dưới, cần có value và maxLength */
  count?: boolean;
}

/** Ô nhập nhiều dòng */
export function TextArea({
  name,
  label,
  hideLabel,
  grow,
  hint,
  error,
  icon: Icon,
  iconColor,
  count,
  ...textarea
}: TextAreaProps) {
  return (
    <Field
      name={name}
      label={label}
      hideLabel={hideLabel}
      hint={hint}
      error={error}
    >
      <div className="group relative">
        {Icon && iconColor && (
          <span className={`${ICON_TILE} top-2 ${iconColor}`}>
            <Icon size={17} aria-hidden />
          </span>
        )}
        {Icon && !iconColor && (
          <Icon
            size={18}
            aria-hidden
            className="pointer-events-none absolute top-3.5 left-4 text-brand"
          />
        )}
        <textarea
          id={name}
          name={name}
          rows={3}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? `${name}-note` : undefined}
          className={`${FIELD} ${fieldBorder(error)} block resize-none ${grow ? "field-sizing-content min-h-36" : ""} ${iconColor ? TILE_FIELD : Icon ? "pl-12" : ""}`}
          {...textarea}
        />
        {count && (
          <span
            aria-hidden
            className="pointer-events-none absolute right-3.5 bottom-2 text-xs"
          >
            {String(textarea.value ?? "").length}/{textarea.maxLength}
          </span>
        )}
      </div>
    </Field>
  );
}
