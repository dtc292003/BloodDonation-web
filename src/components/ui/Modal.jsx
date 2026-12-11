import { useEffect, useId, useRef } from "react";
import Button from "./Button";
export default function Modal({ open, title, children, onClose, footer, busy = false }) {
  const ref = useRef(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const before = document.activeElement;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      if (before instanceof HTMLElement && before.isConnected && before.getClientRects().length) before.focus();
    };
  }, [open]);
  return <dialog ref={ref} aria-labelledby={id} onCancel={event => { event.preventDefault(); if (!busy) onClose(); }} className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-lg overflow-auto rounded-xl border border-[var(--bd-line,#E2E6EB)] bg-white p-5 text-[var(--bd-ink,#263445)] backdrop:bg-black/35 sm:p-6">
    <div className="flex min-w-0 items-start justify-between gap-4"><h2 id={id} className="bd-wrap text-lg font-semibold">{title}</h2><Button variant="outline" disabled={busy} onClick={onClose}>Đóng</Button></div>
    <div className="mt-5">{children}</div>{footer && <div className="mt-6 flex flex-wrap justify-end gap-2">{footer}</div>}
  </dialog>;
}
export function ConfirmDialog({ open, title, description, onClose, onConfirm, busy, danger = false }) {
  return <Modal open={open} title={title} onClose={onClose} busy={busy} footer={<><Button variant="outline" disabled={busy} onClick={onClose}>Hủy</Button><Button variant={danger ? "danger" : "primary"} loading={busy} onClick={onConfirm}>Xác nhận</Button></>}><p className="text-sm leading-6 text-[var(--bd-muted,#475569)]">{description}</p></Modal>;
}
