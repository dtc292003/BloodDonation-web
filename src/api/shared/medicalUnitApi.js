import { id, get } from "./managementHttp.js";

export const medicalUnitApi = {
  // ADMIN có quyền xét duyệt đơn vị; không dùng endpoint này cho MEDICAL.
  unit: (value, signal) => get(`/medical-units/${id(value)}`, signal),
  // MEDICAL: server tự xác định đơn vị từ tài khoản xác thực.
  me: (signal) => get("/medical-units/me", signal),
};
