import type { TextareaHTMLAttributes } from "react";
import { FIELD, Field, fieldBorder } from "./Field";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  label: string;
  hint?: string;
  error?: string;
}

/** Ô nhập nhiều dòng */
export function TextArea({
  name,
  label,
  hint,
  error,
  ...textarea
}: TextAreaProps) {
  return (
    <Field name={name} label={label} hint={hint} error={error}>
      <textarea
        id={name}
        name={name}
        rows={3}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${name}-note` : undefined}
        className={`${FIELD} ${fieldBorder(error)} block resize-none`}
        {...textarea}
      />
    </Field>
  );
}
