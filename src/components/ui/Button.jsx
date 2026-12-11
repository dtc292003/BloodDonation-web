const variants = {
  primary: "border-transparent bg-[var(--bd-primary,#B4232D)] text-white hover:bg-[var(--bd-primary-hover,#941D27)]",
  secondary: "border-transparent bg-[var(--bd-canvas,#F7F8FA)] text-[var(--bd-ink,#263445)] hover:bg-[var(--bd-line,#E2E6EB)]",
  outline: "border-[var(--bd-control-line,#CBD5E1)] bg-white text-[var(--bd-ink,#263445)] hover:border-[var(--bd-primary,#B4232D)]",
  danger: "border-[var(--bd-primary,#B4232D)] bg-white text-[var(--bd-primary,#B4232D)] hover:bg-[var(--bd-primary-soft,#FDF2F2)]",
};
export default function Button({ children, variant = "primary", type = "button", loading = false, disabled = false, className = "", ...props }) {
  return <button {...props} type={type} disabled={disabled || loading} aria-busy={loading} className={`inline-flex min-h-[var(--bd-control-height,44px)] items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant] || variants.primary} ${className}`}>{loading ? "Đang xử lý…" : children}</button>;
}
