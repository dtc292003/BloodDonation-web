import { validId } from "../shared/managementRules.js";

// Kiểm tra contract và chính chủ ở UI; quyền truy cập vẫn do Backend quyết định.
export function validateOwnMedicalUnit(data, userId) {
  if (
    !validId(userId) ||
    !validId(data?.medicalUnitId) ||
    !validId(data?.userId) ||
    String(data.userId) !== String(userId)
  ) {
    throw new Error(
      "Thông tin hồ sơ đơn vị không hợp lệ. Vui lòng liên hệ quản trị hệ thống.",
    );
  }
  return data;
}
