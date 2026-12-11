// Dialog native giữ focus trong hộp thoại, Escape chỉ đóng khi không gửi request.
import { useEffect, useRef } from "react";
import { Button } from "./Button.jsx";
export function Modal({ title, onClose, children, busy = false }) {
  const ref = useRef(null);
  // Dialog native xử lý focus; cleanup cần chạy khi unmount và React StrictMode.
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
        if (!busy) {
          onClose();
        }
      }}
      aria-label={title}
      className="management-modal m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-md border border-[#E2E6EB] bg-white p-0 text-[#263445] shadow-xl backdrop:bg-slate-950/45 backdrop:backdrop-blur-sm"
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
