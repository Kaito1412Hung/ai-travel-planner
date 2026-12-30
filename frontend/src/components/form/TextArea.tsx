import type { TextareaHTMLAttributes } from "react";
import { FIELD, Field, fieldBorder } from "./Field";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  label: string;
  hideLabel?: boolean;
  /** Gõ nhiều thì ô tự cao ra */
  grow?: boolean;
  hint?: string;
  error?: string;
}

/** Ô nhập nhiều dòng */
export function TextArea({
  name,
  label,
  hideLabel,
  grow,
  hint,
  error,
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
      <textarea
        id={name}
        name={name}
        rows={3}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${name}-note` : undefined}
        className={`${FIELD} ${fieldBorder(error)} block resize-none ${grow ? "field-sizing-content min-h-36" : ""}`}
        {...textarea}
      />
    </Field>
  );
}
