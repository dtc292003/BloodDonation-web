function PrimaryButton({
  children,
  type = "button",
  loading = false,
  disabled = false,
}) {
  return (
    <button
      type={type}
      disabled={loading || disabled}
      aria-busy={loading}
      className="flex min-h-12 w-full items-center justify-center rounded-lg bg-[#B4232D] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 active:brightness-95 hover:bg-[#941D27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4232D] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? "Đang xử lý..." : children}
    </button>
  );
}

export default PrimaryButton;
