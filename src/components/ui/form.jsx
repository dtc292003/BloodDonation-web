// Reuse the tested V10 registration controls; do not fork their validation/UI.
export { default as Input } from "../registration/fields/FormField";
export { default as Select } from "../registration/fields/SelectField";
export { default as PasswordInput } from "../registration/fields/PasswordField";
import { useId } from "react";
export function TextArea({ label, error, required, ...props }) {
  const id = useId();
  return <div className="grid gap-2"><label htmlFor={id} className="text-sm font-semibold">{label}{required && <span className="text-[var(--bd-primary,#B4232D)]"> *</span>}</label><textarea {...props} id={id} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className="min-h-24 w-full rounded-lg border border-[var(--bd-control-line,#CBD5E1)] bg-white p-3 text-sm" />{error && <p id={`${id}-error`} role="alert" className="text-xs text-[var(--bd-primary,#B4232D)]">{error}</p>}</div>;
}
export function Checkbox({ label, ...props }) {
  return <label className="flex min-h-11 items-center gap-3 text-sm"><input {...props} type="checkbox" className="size-4 shrink-0 accent-[var(--bd-primary,#B4232D)]" />{label}</label>;
}
