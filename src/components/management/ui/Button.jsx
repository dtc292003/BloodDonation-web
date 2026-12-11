// Nút dùng chung với focus rõ và trạng thái disabled.
const baseButton =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-[background-color,color,box-shadow,transform] duration-150 ease-out enabled:active:scale-[0.97] enabled:hover:shadow-sm motion-reduce:enabled:active:scale-100 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4232D] disabled:cursor-not-allowed disabled:opacity-50";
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
          ? "bg-[#B4232D] text-white enabled:hover:bg-[#971D26]"
          : danger
            ? "border border-[#D6DBE2] bg-white text-[#B4232D] enabled:hover:bg-[#FDF3F4]"
            : "border border-[#D6DBE2] bg-white text-[#344054] enabled:hover:bg-[#F7F8FA]"
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
