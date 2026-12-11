// API thông báo: chỉ sử dụng endpoint đã có; không tự cấp quyền hoặc cập nhật dữ liệu giả.
import { id, get, list, patch } from "./managementHttp.js";
export const notificationsApi = {
  notifications: (page, signal) =>
    list("/notifications", signal, { page, size: 20 }),
  unread: (signal) => get("/notifications/unread-count", signal),
  read: (value) => patch(`/notifications/${id(value)}/read`),
  readAll: () => patch("/notifications/read-all"),
};
