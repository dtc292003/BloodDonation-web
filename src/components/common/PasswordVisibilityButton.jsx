import GoogleIcon from "./GoogleIcon";

export default function PasswordVisibilityButton({ visible, onToggle, disabled = false, className = "" }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onToggle}
      aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
      aria-pressed={visible}
      className={`flex min-h-11 w-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent p-0 text-[#64748B] transition-colors duration-150 hover:text-[#263445] focus-visible:text-[#B4232D] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#B4232D] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <GoogleIcon name={visible ? "visibility_off" : "visibility"} size={20} />
    </button>
  );
}
