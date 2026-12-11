// Quản lý dữ liệu, trạng thái và thao tác đơn vị y tế. API xác nhận thành công trước khi tải lại danh sách.
import { useCallback, useState } from "react";
import useManagementResource from "../useManagementResource.js";
import { adminApi } from "../../api/admin/adminApi.js";
import { getApiErrorMessage } from "../../utils/apiError.js";
export function useUnitDetail({ id, onChanged }) {
  const load = useCallback((signal) => adminApi.unit(id, signal), [id]);
  const docs = useCallback((signal) => adminApi.documents(id, signal), [id]);
  const r = useManagementResource(`unit:${id}`, load);
  const d = useManagementResource(`unit-docs:${id}`, docs);
  const [action, setAction] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(null);
  const [notice, setNotice] = useState("");
  const u = r.data;
  // Tải blob bằng Axios có Bearer; URL tạm được thu hồi để giải phóng tài nguyên.
  async function download(doc) {
    setBusy(doc.documentId);
    setError("");
    try {
      const blob = await adminApi.document(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = (doc.fileName || "giay-to").replace(/[\\/]/g, "_");
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusy(null);
    }
  }
  // Sau khi xét duyệt, tải lại cả hồ sơ chi tiết và hàng đợi.
  const submitDecision = async (reason) => {
    await adminApi.reviewUnit(id, action, reason);
    setNotice("Đã cập nhật hồ sơ đơn vị.");
    r.retry();
    d.retry();
    onChanged();
  };
  return {
    r,
    d,
    action,
    setAction,
    error,
    busy,
    notice,
    u,
    download,
    submitDecision,
  };
}
