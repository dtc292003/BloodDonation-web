import { Modal } from "../../management/ui/Modal.jsx";
import { Button } from "../../management/ui/Button.jsx";
import { DataState } from "../../management/ui/DataState.jsx";
import { PermissionTable } from "./PermissionTable.jsx";

// Hiển thị tên/email, giải thích tác động thay đổi quyền bằng tiếng Việt.
export function TargetPermissionsView({
  target,
  onClose,
  userId,
  r,
  busy,
  notice,
  error,
  dirty,
  save,
  ...model
}) {
  const self = String(target.userId) === String(userId);
  return (
    <Modal
      title={self ? "Quyền của bạn" : "Chỉnh sửa quyền sử dụng"}
      onClose={onClose}
      busy={busy}
    >
      <p className="font-medium">{target.fullName || target.email}</p>
      <p className="text-sm text-slate-500">{target.email}</p>
      <p className="text-sm leading-6 text-slate-600">
        {self
          ? "Bạn có thể xem nhưng không thể tự thay đổi quyền của mình."
          : "Chọn các công việc quản trị viên này được phép thực hiện. Người dùng sẽ cần đăng nhập lại sau khi quyền thay đổi."}
      </p>
      {notice && (
        <p role="status" className="text-sm text-emerald-700">
          {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-[#B4232D]">
          {error}
        </p>
      )}
      <DataState resource={r}>
        <form className="space-y-4" onSubmit={save}>
          <PermissionTable
            {...model}
            target={target}
            userId={userId}
            busy={busy}
          />
          <div className="flex justify-end gap-2">
            <Button onClick={onClose} disabled={busy}>
              {self ? "Đóng" : "Hủy"}
            </Button>
            {!self && (
              <Button type="submit" primary disabled={busy || !dirty}>
                {busy ? "Đang lưu…" : "Lưu thay đổi"}
              </Button>
            )}
          </div>
        </form>
      </DataState>
    </Modal>
  );
}
