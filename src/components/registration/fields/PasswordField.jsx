
import { useId, useState } from "react";
import PasswordVisibilityButton from "../../common/PasswordVisibilityButton";

import {
  fieldWrapper,
  fieldLabel,
  fieldRequired,
  fieldError,
  fieldControl,
  fieldControlError,
} from "./fieldStyles";

export default function PasswordField({
  label,
  name,
  value,
  onChange,
  error,
  autoComplete = "new-password",
  required = true,
  placeholder = name === "confirmPassword" ? "Nhập lại mật khẩu" : "Nhập mật khẩu",
  describedBy,
  matches,
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  return (
    <div className={fieldWrapper}>
      <label htmlFor={id} className={fieldLabel}>
        {label}
        {required && (
          <span className={fieldRequired} aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>

      <div
        className={`
          ${fieldControl}
          flex w-full min-w-0 items-center overflow-hidden
          focus-within:border-[#B4232D]
          focus-within:ring-2 focus-within:ring-[#B4232D]/15
          ${error || matches === false ? fieldControlError : ""}
        `}
      >
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          value={value ?? ""}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          minLength={8}
          maxLength={64}
          required={required}
          aria-invalid={Boolean(error || matches === false)}
          aria-describedby={[describedBy, error ? `${id}-error` : typeof matches === "boolean" ? `${id}-match` : null].filter(Boolean).join(" ") || undefined}
          className="
            min-h-[46px] min-w-0 flex-1
            border-0 bg-transparent
            px-3.5 py-2
            text-base text-[#263445] sm:text-sm
            outline-none
            placeholder:text-[#64748B] [&::-ms-reveal]:hidden
          "
        />

        <PasswordVisibilityButton visible={visible} onToggle={() => setVisible(prev => !prev)} className="h-[46px]" />
      </div>

      {!error && typeof matches === "boolean" && (
        <span id={`${id}-match`} role="status" className={matches ? "text-xs leading-5 text-[#15803D]" : fieldError}>
          {matches ? "Mật khẩu trùng khớp." : "Mật khẩu nhập lại chưa khớp."}
        </span>
      )}

      {error && (
        <span
          id={`${id}-error`}
          className={fieldError}
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  );
}
