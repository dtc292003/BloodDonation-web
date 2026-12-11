// API phân quyền: chỉ sử dụng endpoint đã có; không tự cấp quyền hoặc cập nhật dữ liệu giả.
import axiosClient from "../axiosClient.js";
import { id, list } from "../shared/managementHttp.js";
export const permissionsApi = {
  catalog: (signal) => list("/permissions/admin", signal),
  permissions: (value, signal) =>
    list(`/permissions/admins/${id(value)}`, signal),
  grant: (value, code) =>
    axiosClient.put(
      `/permissions/admins/${id(value)}/${encodeURIComponent(code)}`,
    ),
  revoke: (value, code) =>
    axiosClient.delete(
      `/permissions/admins/${id(value)}/${encodeURIComponent(code)}`,
    ),
};
