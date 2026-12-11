// Xác nhận thao tác, khóa submit khi chờ API và giữ lỗi trong dialog.
import { useState } from "react";
import { getApiErrorMessage } from "../../../utils/apiError.js";
import { Button } from "./Button.jsx";
import { Modal } from "./Modal.jsx";
import { inputClass } from "./formStyles.js";
export function ConfirmAction({
  title,
  description,
  needsReason = false,
  onClose,
  onSubmit,
}) {
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // Chặn gửi trùng; chỉ đóng dialog khi callback API hoàn thành thành công.
  async function submit(e) {
    e.preventDefault();
    if (busy) {
      return;
    }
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
