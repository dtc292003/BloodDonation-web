// Quản lý dữ liệu, trạng thái và thao tác nội dung. API xác nhận thành công trước khi tải lại danh sách.
import { useCallback } from "react";
import useAuth from "../useAuth";
import useManagementResource from "../useManagementResource.js";
import { adminApi } from "../../api/admin/adminApi.js";
export function useContentDetail({ id, onClose, onEdit }) {
  const { userId } = useAuth();
  const load = useCallback((signal) => adminApi.content(id, signal), [id]);
  const r = useManagementResource(`content:${id}`, load);
  const c = r.data;
  return { onClose, onEdit, userId, r, c };
}
