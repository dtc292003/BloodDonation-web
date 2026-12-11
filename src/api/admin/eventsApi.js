// API sự kiện: chỉ sử dụng endpoint đã có; không tự cấp quyền hoặc cập nhật dữ liệu giả.
import { reasonValue } from "../../utils/adminRules.js";
import { id, list, patch } from "../shared/managementHttp.js";
export const eventsApi = {
  pendingEvents: (signal) => list("/admin/donation-events/pending", signal),
  approveEvent: (value) => patch(`/admin/donation-events/${id(value)}/approve`),
  rejectEvent: (value, reason) =>
    patch(`/admin/donation-events/${id(value)}/reject`, {
      reason: reasonValue(reason),
    }),
};
