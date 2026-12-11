import { useEffect, useRef, useState } from "react";
import { LABELS } from "../../utils/managementMetrics.js";
import { getApiErrorMessage } from "../../utils/apiError.js";
export const inputClass =
  "min-h-10 w-full rounded-md border border-[#D6DBE2] bg-white px-3 py-2 text-sm text-[#263445] focus-visible:outline-2 focus-visible:outline-[#B4232D]";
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
      className={`${baseButton} ${primary ? "bg-[#B4232D] text-white hover:bg-[#971D26]" : danger ? "border border-[#D6DBE2] bg-white text-[#B4232D] hover:bg-[#FDF3F4]" : "border border-[#D6DBE2] bg-white text-[#344054] hover:bg-[#F7F8FA]"} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
export function Heading({ title, description, children }) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E6EB] pb-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#263445]">
          {title}
        </h1>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-[#64748B]">
          {description}
        </p>
      </div>
      {children}
    </header>
  );
}
export function Status({ value }) {
  const color = ["ACTIVE", "APPROVED", "PUBLISHED", "COMPLETED"].includes(value)
    ? "bg-emerald-600"
    : ["LOCKED", "REJECTED", "SUSPENDED", "CANCELLED"].includes(value)
      ? "bg-[#B4232D]"
      : ["PENDING", "PENDING_EMAIL", "PENDING_APPROVAL"].includes(value)
        ? "bg-amber-500"
        : "bg-slate-400";
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm">
      <span
        aria-hidden="true"
        className={`size-2 shrink-0 rounded-full ${color}`}
      />
      {LABELS[value] ??
        { PUBLISHED: "Đã công bố", HIDDEN: "Đã ẩn" }[value] ??
        value ??
        "—"}
    </span>
  );
}
export function DataState({ resource, children }) {
  if (resource.loading)
    return (
      <p
        role="status"
        className="border-y border-[#E2E6EB] bg-white p-6 text-sm text-[#64748B]"
      >
        Đang tải dữ liệu…
      </p>
    );
  if (resource.error)
    return (
      <div
        role="alert"
        className="space-y-3 border-l-2 border-[#B4232D] bg-white p-4 text-sm"
      >
        <p className="text-[#B4232D]">{resource.error}</p>
        <Button onClick={resource.retry}>Thử lại</Button>
      </div>
    );
  return children;
}
export function Table({
  columns,
  rows,
  rowKey,
  empty = "Không có dữ liệu phù hợp.",
}) {
  return (
    <div className="overflow-x-auto rounded-md border border-[#E2E6EB] bg-white">
      <table className="w-full min-w-[620px] text-left text-sm">
        <thead className="border-b border-[#E2E6EB] bg-[#F7F8FA] text-xs font-medium text-[#475569]">
          <tr>
            {columns.map((c) => (
              <th key={c.label} scope="col" className="px-4 py-3 font-medium">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E6EB]">
          {rows.length ? (
            rows.map((row) => (
              <tr key={rowKey(row)} className="hover:bg-[#FAFBFC]">
                {columns.map((c) => (
                  <td
                    key={c.label}
                    className="max-w-[360px] break-words px-4 py-3 align-middle"
                  >
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-10 text-center text-[#64748B]"
              >
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
export function Details({ fields }) {
  return (
    <dl className="divide-y divide-[#E2E6EB]">
      {fields.map(([label, value]) => (
        <div
          key={label}
          className="grid gap-1 py-3 text-sm sm:grid-cols-[160px_1fr] sm:gap-4"
        >
          <dt className="text-[#64748B]">{label}</dt>
          <dd className="min-w-0 whitespace-pre-wrap break-words text-[#263445]">
            {value ?? "—"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
export function Modal({ title, onClose, children, busy = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      aria-label={title}
      className="m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-2xl overflow-y-auto rounded-lg border border-[#E2E6EB] bg-white p-0 text-[#263445] shadow-xl backdrop:bg-black/35"
    >
      <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#E2E6EB] bg-white px-5 py-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <Button disabled={busy} onClick={onClose} aria-label="Đóng">
          Đóng
        </Button>
      </header>
      <div className="space-y-4 p-5">{children}</div>
    </dialog>
  );
}
export function ConfirmAction({
  title,
  description,
  needsReason = false,
  onClose,
  onSubmit,
}) {
  const [reason, setReason] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await onSubmit(reason);
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal title={title} busy={busy} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <p className="text-sm leading-6 text-[#475569]">{description}</p>
        {needsReason && (
          <label className="block text-sm font-medium">
            Lý do
            <textarea
              required
              maxLength={2000}
              rows={4}
              className={`${inputClass} mt-2`}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </label>
        )}
        {error && (
          <p role="alert" className="text-sm text-[#B4232D]">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button onClick={onClose} disabled={busy}>
            Hủy
          </Button>
          <Button
            type="submit"
            primary
            disabled={busy || (needsReason && !reason.trim())}
          >
            {busy ? "Đang xử lý…" : "Xác nhận"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
export function Pager({ page, onChange, hasNext, loading = false }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#64748B]">
      <span>Trang {page + 1}</span>
      <div className="flex gap-2">
        <Button
          disabled={loading || page === 0}
          onClick={() => onChange(page - 1)}
        >
          Trước
        </Button>
        <Button
          disabled={loading || !hasNext}
          onClick={() => onChange(page + 1)}
        >
          Tiếp
        </Button>
      </div>
    </div>
  );
}
