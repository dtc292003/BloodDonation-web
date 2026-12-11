// Quản lý dữ liệu, trạng thái và thao tác báo cáo. API xác nhận thành công trước khi tải lại danh sách.
import useManagementResource from "../useManagementResource.js";
export function usePendingRow({ label, path, load }) {
  const r = useManagementResource(path, load);
  return { label, path, r };
}
