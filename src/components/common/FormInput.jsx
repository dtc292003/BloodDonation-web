
import { useState } from "react";
import PasswordVisibilityButton from "./PasswordVisibilityButton";

function FormInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  disabled = false,
  required = false,
  variant = "default",
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const underline = variant === "underline";
  const emailIcon = underline && type === "email";

  const inputType =
    isPassword && showPassword ? "text" : type;

  return (
    <div>
      <label
        htmlFor={id}
        className={`block text-sm font-semibold text-[#263445] ${underline ? "mb-1" : "mb-2"}`}
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          name={id}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          required={required}
          className={`h-12 w-full bg-white text-base sm:text-sm text-[#263445] outline-none transition-colors placeholder:text-[#64748B] focus:border-[#B4232D] focus:ring-2 focus:ring-[#B4232D]/15 disabled:bg-slate-50 ${
            underline ? "rounded-none border-0 border-b border-[#AAB4C0] px-0" : "rounded-lg border border-[#CBD5E1] px-3.5"
          } ${isPassword || emailIcon ? "pr-12" : ""} ${isPassword ? "[&::-ms-reveal]:hidden" : ""}`}
        />

        {emailIcon && <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[#64748B]"><span className="material-symbols-outlined !text-xl">mail</span></span>}
        {isPassword && (
          <PasswordVisibilityButton
            visible={showPassword}
            onToggle={() => setShowPassword(prev => !prev)}
            disabled={disabled}
            className="absolute inset-y-0 right-0"
          />
        )}
      </div>
    </div>
  );
}

export default FormInput;
