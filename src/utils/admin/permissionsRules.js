// Quy tắc nghiệp vụ phân quyền: hỗ trợ UI, không thay thế kiểm tra quyền và trạng thái tại Backend.
import { validId } from "../shared/managementRules.js";
export const ADMIN_LABELS = {
  ADMIN_MANAGE_ADMIN_PERMISSIONS: "Quản lý quyền quản trị",
  ADMIN_MANAGE_USERS: "Quản lý tài khoản",
  ADMIN_REVIEW_MEDICAL_UNITS: "Xét duyệt đơn vị y tế",
  ADMIN_REVIEW_EVENTS: "Xét duyệt sự kiện",
  ADMIN_MANAGE_CONTENT: "Quản lý nội dung",
  ADMIN_VIEW_REPORTS: "Thống kê và báo cáo",
};
// Không tự cấp quyền, không thao tác quyền STAFF hoặc quyền mà actor không sở hữu.
export const canChangePermission = (actorId, targetId, own, code) =>
  validId(targetId) &&
  String(actorId) !== String(targetId) &&
  own.includes("ADMIN_MANAGE_ADMIN_PERMISSIONS") &&
  Object.hasOwn(ADMIN_LABELS, code) &&
  own.includes(code);
