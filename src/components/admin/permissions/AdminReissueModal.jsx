import { useCallback, useRef, useState } from "react";
import { Modal } from "../../management/ui/Modal.jsx";
import { Button } from "../../management/ui/Button.jsx";
import { DataState } from "../../management/ui/DataState.jsx";
import useManagementResource from "../../../hooks/useManagementResource.js";
import { adminAccountsApi } from "../../../api/admin/adminAccountsApi.js";
import { canReissueAdmin } from "../../../utils/admin/adminAccountRules.js";
import { getApiErrorMessage } from "../../../utils/apiError.js";

export function AdminReissueModal({
  target,
  userId,
  permissions,
  onClose,
  onComplete,
}) {
  const id = target.userId;
  const load = useCallback(
    (signal) => adminAccountsApi.admin(id, signal),
    [id],
  );
  const detail = useManagementResource(`admin-reissue:${id}`, load);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [uncertain, setUncertain] = useState(false);
  const pending = useRef(false);
  const eligible = canReissueAdmin(detail.data, userId, permissions);
  async function submit(event) {
    event.preventDefault();
    if (pending.current || !eligible || uncertain) return;
    pending.current = true;
    setBusy(true);
    setError("");
    try {
      onComplete(await adminAccountsApi.reissueAdmin(id), "reissue");
    } catch (err) {
      const unknown = !err.response || err.response.status >= 500;
      setUncertain(unknown);
      setError(
        unknown
          ? "Chưa xác định kết quả. Đóng hộp thoại và làm mới danh sách trước khi thử lại."
          : getApiErrorMessage(err),
      );
      detail.retry();
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  return (
    <Modal title="Cấp lại mật khẩu tạm" onClose={onClose} busy={busy}>
      {error && (
        <p role="alert" className="text-sm text-[#B4232D]">
          {error}
        </p>
      )}
      <DataState resource={detail}>
        {detail.data && (
          <form className="space-y-4" onSubmit={submit}>
            <div>
              <p className="font-medium">
                {detail.data.fullName || "Quản trị viên"}
              </p>
              <p className="break-all text-sm text-slate-500">
                {detail.data.email}
              </p>
            </div>
            <p className="text-sm leading-6 text-slate-600">
              Mật khẩu và phiên đăng nhập cũ sẽ mất hiệu lực. Quản trị viên phải
              nhận thư và đổi mật khẩu mới; các quyền hiện tại được giữ nguyên.
            </p>
            <p className="text-sm leading-6 text-slate-600">
              Không cấp lại cho ADMIN toàn quyền cuối cùng. Hệ thống kiểm tra
              giới hạn 60 giây giữa các lần cấp.
            </p>
            {!eligible && (
              <p role="status" className="text-sm text-[#B4232D]">
                Tài khoản không đủ điều kiện hoặc vượt phạm vi quyền của bạn.
              </p>
            )}
            <div className="flex justify-end gap-2">
              <Button disabled={busy} onClick={onClose}>
                Hủy
              </Button>
              <Button
                type="submit"
                primary
                disabled={busy || uncertain || !eligible}
              >
                {busy ? "Đang xử lý…" : "Xác nhận cấp lại"}
              </Button>
            </div>
          </form>
        )}
      </DataState>
    </Modal>
  );
}
