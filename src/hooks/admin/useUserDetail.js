// Quản lý dữ liệu, trạng thái và thao tác tài khoản. API xác nhận thành công trước khi tải lại danh sách.
import { useCallback } from "react";
import useManagementResource from "../useManagementResource.js";
import { adminApi } from "../../api/admin/adminApi.js";
export function useUserDetail({ id, onClose }) {
  const load = useCallback((signal) => adminApi.user(id, signal), [id]);
  const r = useManagementResource(`user:${id}`, load);
  const u = r.data;
  return { onClose, r, u };
}
