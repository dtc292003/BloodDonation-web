import { useRef, useState } from "react";
import { Modal } from "../../management/ui/Modal.jsx";
import { Button } from "../../management/ui/Button.jsx";
import { adminAccountsApi } from "../../../api/admin/adminAccountsApi.js";
import { permissionCopy } from "../../../constants/admin/permissionCopy.js";
import {
  ADMIN_CODES,
  invitationPayload,
} from "../../../utils/admin/adminAccountRules.js";
import { getApiErrorMessage } from "../../../utils/apiError.js";

export function AdminInviteModal({ allowed, onClose, onComplete }) {
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [uncertain, setUncertain] = useState(false);
  const pending = useRef(false);
  function toggle(code, checked) {
    setSelected((previous) =>
      checked
        ? [...new Set([...previous, code])]
        : previous.filter((item) => item !== code),
    );
    setError("");
  }
  async function submit(event) {
    event.preventDefault();
    if (pending.current || uncertain) return;
    let payload;
    try {
      payload = invitationPayload(email, selected, allowed);
    } catch (err) {
      setError(err.message);
      return;
    }
    pending.current = true;
    setBusy(true);
    setError("");
    try {
      const result = await adminAccountsApi.createAdmin(payload);
      onComplete(result, "create");
    } catch (err) {
      const unknown = !err.response || err.response.status >= 500;
      setUncertain(unknown);
      setError(
        unknown
          ? "Chưa xác định được kết quả cấp tài khoản. Hãy đóng hộp thoại, làm mới danh sách và tìm email trước khi thử lại."
          : getApiErrorMessage(err),
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  return (
    <Modal title="Thêm quản trị viên" onClose={onClose} busy={busy}>
      <form onSubmit={submit} className="space-y-5">
        <label className="block space-y-2 text-sm font-medium">
          <span>Email đăng nhập</span>
          <input
            type="email"
            required
            maxLength={255}
            autoComplete="off"
            value={email}
            disabled={busy || uncertain}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            placeholder="Nhập email quản trị viên"
            className="min-h-11 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-[#B4232D]"
          />
        </label>
        <fieldset disabled={busy || uncertain} className="space-y-2">
          <legend className="text-sm font-semibold">Quyền sử dụng</legend>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {ADMIN_CODES.map((code) => {
              const [label, description] = permissionCopy[code];
              const editable = allowed.includes(code);
              return (
                <label
                  key={code}
                  className={`flex items-start gap-3 py-3 text-sm ${editable ? "" : "opacity-60"}`}
                >
                  <input
                    type="checkbox"
                    className="mt-1 size-4 accent-[#B4232D]"
                    disabled={!editable}
                    checked={selected.includes(code)}
                    onChange={(event) => toggle(code, event.target.checked)}
                  />
                  <span>
                    <span className="block font-medium">{label}</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-500">
                      {description}
                      {!editable && " (Không có quyền cấp)"}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
          <p className="text-xs text-slate-500">
            Đã chọn {selected.length}/6 quyền.
          </p>
        </fieldset>
        <p className="text-sm leading-6 text-slate-600">
          Hệ thống gửi mật khẩu tạm có hiệu lực 24 giờ qua email. Người nhận
          phải đổi mật khẩu trước khi sử dụng hệ thống.
        </p>
        {error && (
          <p role="alert" className="text-sm text-[#B4232D]">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button disabled={busy} onClick={onClose}>
            Hủy
          </Button>
          <Button
            type="submit"
            primary
            disabled={busy || uncertain || !email.trim() || !selected.length}
          >
            {busy ? "Đang cấp…" : "Cấp tài khoản"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
