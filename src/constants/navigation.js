import { ROLES, getRolePath } from "./roles.js";
import { PERMISSIONS, hasRequiredPermissions, getPermissionCatalogByRole } from "./permissions.js";
const P = PERMISSIONS;
const item = (label, path, icon, permission, enabled = false) => ({ label, path, icon, required: permission ? [permission] : [], enabled });
export const MANAGEMENT_NAV = Object.freeze({
  ADMIN: [item("Quản lý tài khoản", "/admin/users", "group", P.ADMIN_MANAGE_USERS), item("Đơn vị y tế", "/admin/medical-units", "local_hospital", P.ADMIN_REVIEW_MEDICAL_UNITS), item("Sự kiện hiến máu", "/admin/events", "event", P.ADMIN_REVIEW_EVENTS), item("Quản lý nội dung", "/admin/content", "article", P.ADMIN_MANAGE_CONTENT), item("Phân quyền quản trị", "/admin/permissions", "admin_panel_settings", P.ADMIN_MANAGE_ADMIN_PERMISSIONS), item("Thống kê và báo cáo", "/admin/reports", "monitoring", P.ADMIN_VIEW_REPORTS)],
  MEDICAL: [item("Thông tin đơn vị", "/medical/unit", "local_hospital"), item("Quản lý nhân sự", "/medical/employees", "group")],
  STAFF: [item("Quản lý sự kiện", "/staff/events", "event", P.STAFF_MANAGE_EVENTS), item("Duyệt đăng ký", "/staff/registrations", "fact_check", P.STAFF_REVIEW_REGISTRATIONS), item("Check-in", "/staff/check-in", "qr_code_scanner", P.STAFF_CHECK_IN), item("Khám sàng lọc", "/staff/screenings", "medical_services", P.STAFF_HEALTH_SCREENING), item("Phiếu hiến máu", "/staff/donations", "bloodtype", P.STAFF_RECORD_DONATIONS), item("Ghi kết quả xét nghiệm", "/staff/blood-tests", "science", P.STAFF_RECORD_BLOOD_TESTS), item("Công bố xét nghiệm", "/staff/blood-test-publication", "verified", P.STAFF_PUBLISH_BLOOD_TESTS), item("Yêu cầu máu", "/staff/blood-requests", "water_drop", P.STAFF_MANAGE_BLOOD_REQUESTS)]
});
export const PUBLIC_NAV = [item("Trang chủ", "/", "home", null, true)];
export const CITIZEN_NAV = [item("Hồ sơ cá nhân", "/user/profile", "person", null, true), item("Đổi mật khẩu", "/user/change-password", "lock", null, true)];
export const filterNavigation = (items, granted = []) => items.filter(entry => entry.enabled === true && hasRequiredPermissions(Array.isArray(granted) ? granted : [], entry.required || []));
export function getActiveNavigationItem(items, pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return items.filter(item => path === item.path || (item.path.split("/").length > 2 && path.startsWith(`${item.path}/`))).sort((a,b) => b.path.length - a.path.length)[0];
}
export function getManagementNav(role, granted = []) {
  if (![ROLES.ADMIN, ROLES.MEDICAL, ROLES.STAFF].includes(role)) return [];
  const root = getRolePath(role);
  return filterNavigation([item("Tổng quan", root, "space_dashboard", null, true), ...MANAGEMENT_NAV[role], item("Hồ sơ cá nhân", `${root}/profile`, "person", null, true), item("Đổi mật khẩu", `${root}/change-password`, "lock", null, true)], Array.isArray(granted) ? granted.filter(code => getPermissionCatalogByRole(role).includes(code)) : []);
}
