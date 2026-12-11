import { useCallback, useState } from "react";
import useAuth from "../useAuth";
import useManagementResource from "../useManagementResource.js";
import { adminApi } from "../../api/admin/adminApi.js";
import { buildPermissionChanges } from "../../utils/admin/permissionChanges.js";
import { getApiErrorMessage } from "../../utils/apiError.js";

// Backend nhận từng quyền một; nếu lỗi giữa chừng, tải lại dữ liệu thật.
export function useTargetPermissions({ target, catalog, onClose, onChanged }) {
  const { userId, permissions } = useAuth();
  const id = target.userId;
  const load = useCallback((signal) => adminApi.permissions(id, signal), [id]);
  const r = useManagementResource(`admin-permissions:${id}`, load);
  const [draft, setDraft] = useState({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const granted = new Set((r.data ?? []).map((item) => item.permissionCode));
  const dirty = Object.entries(draft).some(
    ([code, checked]) => granted.has(code) !== checked,
  );
  function change(code, checked) {
    setDraft((previous) => ({ ...previous, [code]: checked }));
    setNotice("");
    setError("");
  }
  async function save(event) {
    event.preventDefault();
    if (busy || r.loading || r.error) return;
    setBusy(true);
    setError("");
    setNotice("");
    let count = 0;
    try {
      const changes = buildPermissionChanges(
        userId,
        id,
        permissions,
        granted,
        draft,
      );
      for (const { code, checked } of changes) {
        if (checked) await adminApi.grant(id, code);
        else await adminApi.revoke(id, code);
        count += 1;
      }
      setNotice(`Đã cập nhật ${count} quyền. Quản trị viên cần đăng nhập lại.`);
    } catch (err) {
      setError(
        `${count ? `Đã lưu ${count} quyền trước khi gặp lỗi. ` : ""}${getApiErrorMessage(err)}`,
      );
    } finally {
      setDraft({});
      r.retry();
      onChanged?.();
      setBusy(false);
    }
  }
  return {
    target,
    catalog,
    onClose,
    userId,
    permissions,
    r,
    draft,
    busy,
    notice,
    error,
    granted,
    dirty,
    change,
    save,
  };
}
