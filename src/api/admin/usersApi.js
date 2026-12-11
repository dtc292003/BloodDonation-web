// API tài khoản: chỉ sử dụng endpoint đã có; không tự cấp quyền hoặc cập nhật dữ liệu giả.
import { reasonValue } from "../../utils/adminRules.js";
import { id, get, list, patch } from "../shared/managementHttp.js";
export const usersApi = {
  users: (signal) => list("/users", signal),
  user: (value, signal) => get(`/users/${id(value)}`, signal),
  userStatus: (value, action, reason) =>
    patch(`/users/${id(value)}/status`, {
      action,
      reason: reasonValue(reason),
    }),
};
