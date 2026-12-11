import Button from "./Button";
import Icon from "./Icon";
export function EmptyState({ title = "Chưa có dữ liệu", description, action }) {
  return <div className="grid justify-items-center gap-3 rounded-xl border border-[var(--bd-line,#E2E6EB)] bg-white px-5 py-12 text-center"><Icon name="inbox" /><h2 className="font-semibold">{title}</h2>{description && <p className="max-w-md text-sm leading-6 text-[var(--bd-muted,#475569)]">{description}</p>}{action}</div>;
}
export function ErrorState({ message, retry }) { return <div role="alert" className="space-y-3 rounded-xl border border-[#E8C9CC] bg-white p-5"><p className="text-sm text-[var(--bd-primary,#B4232D)]">{message}</p>{retry && <Button variant="outline" onClick={retry}>Thử lại</Button>}</div>; }
export function Loading({ label = "Đang tải…" }) { return <div role="status" className="flex items-center gap-3 p-5 text-sm text-[var(--bd-muted,#475569)]"><span aria-hidden="true" className="size-5 animate-spin rounded-full border-2 border-[var(--bd-line,#E2E6EB)] border-t-[var(--bd-primary,#B4232D)] motion-reduce:animate-none" />{label}</div>; }
export function Skeleton({ label = "Đang tải dữ liệu" }) { return <div role="status" className="space-y-3 p-5"><span className="sr-only">{label}</span>{[0,1,2].map(i => <div key={i} aria-hidden="true" className="h-8 animate-pulse rounded-lg bg-[var(--bd-line,#E2E6EB)] motion-reduce:animate-none" />)}</div>; }
export function Alert({ children, variant = "info" }) { return <div role={variant === "error" ? "alert" : "status"} className={`rounded-lg border p-3 text-sm leading-6 ${variant === "error" ? "border-[#E8C9CC] bg-[var(--bd-primary-soft,#FDF2F2)] text-[var(--bd-primary,#B4232D)]" : "border-[var(--bd-line,#E2E6EB)] bg-white text-[var(--bd-muted,#475569)]"}`}>{children}</div>; }
