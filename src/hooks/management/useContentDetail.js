// Quản lý dữ liệu, trạng thái và thao tác nội dung. API xác nhận thành công trước khi tải lại danh sách.
import { useCallback } from "react";
import useAuth from "../useAuth";
import useManagementResource from "../useManagementResource.js";
import { contentApi } from "../../api/shared/contentApi.js";
export function useContentDetail({ id, onClose, onEdit }) {
  const { userId, role } = useAuth();
  const load = useCallback((signal) => contentApi.content(id, signal), [id]);
  const r = useManagementResource(`content:${id}`, load);
  const c = r.data;
  return { onClose, onEdit, userId, role, r, c };
}
