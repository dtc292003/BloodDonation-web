import { LABELS } from "../../../utils/managementMetrics.js";
import { inputClass } from "./formStyles.js";
export function Field({ label, children }) {
  return (
    <label className="block space-y-1.5 text-sm font-medium text-[#263445]">
      <span>{label}</span>
      {children}
    </label>
  );
}
export function TextField({ caption, name, defaultValue = "", ...props }) {
  return (
    <Field label={caption}>
      <input
        name={name}
        defaultValue={defaultValue ?? ""}
        className={inputClass}
        {...props}
      />
    </Field>
  );
}
export function SelectField({
  caption,
  name,
  defaultValue = "",
  options,
  required = true,
}) {
  return (
    <Field label={caption}>
      <select
        className={inputClass}
        name={name}
        defaultValue={defaultValue ?? ""}
        required={required}
      >
        <option value="">Chọn...</option>
        {options.map((o) =>
          typeof o === "string" ? (
            <option key={o} value={o}>
              {LABELS[o] ?? o}
            </option>
          ) : (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ),
        )}
      </select>
    </Field>
  );
}
