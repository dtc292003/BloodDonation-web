// Nút dùng chung với focus rõ và trạng thái disabled.
const baseButton =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4232D] disabled:cursor-not-allowed disabled:opacity-50";
export function Button({
  children,
  primary = false,
  danger = false,
  type = "button",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`${baseButton} ${
        primary
          ? "bg-[#B4232D] text-white hover:bg-[#971D26]"
          : danger
            ? "border border-[#D6DBE2] bg-white text-[#B4232D] hover:bg-[#FDF3F4]"
            : "border border-[#D6DBE2] bg-white text-[#344054] hover:bg-[#F7F8FA]"
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
