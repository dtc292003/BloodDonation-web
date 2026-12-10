import { ROLES } from "./roles.js";

export const PERMISSIONS = Object.freeze({
  ADMIN_MANAGE_ADMIN_PERMISSIONS: "ADMIN_MANAGE_ADMIN_PERMISSIONS",
  ADMIN_MANAGE_USERS: "ADMIN_MANAGE_USERS",
  ADMIN_REVIEW_MEDICAL_UNITS: "ADMIN_REVIEW_MEDICAL_UNITS",
  ADMIN_REVIEW_EVENTS: "ADMIN_REVIEW_EVENTS",
  ADMIN_MANAGE_CONTENT: "ADMIN_MANAGE_CONTENT",
  ADMIN_VIEW_REPORTS: "ADMIN_VIEW_REPORTS",
  STAFF_MANAGE_EVENTS: "STAFF_MANAGE_EVENTS",
  STAFF_REVIEW_REGISTRATIONS: "STAFF_REVIEW_REGISTRATIONS",
  STAFF_CHECK_IN: "STAFF_CHECK_IN",
  STAFF_HEALTH_SCREENING: "STAFF_HEALTH_SCREENING",
  STAFF_RECORD_DONATIONS: "STAFF_RECORD_DONATIONS",
  STAFF_RECORD_BLOOD_TESTS: "STAFF_RECORD_BLOOD_TESTS",
  STAFF_PUBLISH_BLOOD_TESTS: "STAFF_PUBLISH_BLOOD_TESTS",
  STAFF_MANAGE_BLOOD_REQUESTS: "STAFF_MANAGE_BLOOD_REQUESTS",
});
export const PERMISSION_VALUES = Object.freeze(Object.values(PERMISSIONS));
export const ADMIN_PERMISSIONS = Object.freeze(PERMISSION_VALUES.filter(code => code.startsWith("ADMIN_")));
export const STAFF_PERMISSIONS = Object.freeze(PERMISSION_VALUES.filter(code => code.startsWith("STAFF_")));
export const isValidPermission = (code) => PERMISSION_VALUES.includes(code);
export function getPermissionCatalogByRole(role) {
  return role === ROLES.ADMIN ? ADMIN_PERMISSIONS : role === ROLES.STAFF ? STAFF_PERMISSIONS : [];
}
export function extractPermissionCodes(items, role) {
  if (!Array.isArray(items)) throw new Error("Phản hồi quyền không hợp lệ.");
  const catalog = getPermissionCatalogByRole(role);
  return [...new Set(items.map(item => item?.permissionCode).filter(code => catalog.includes(code)))];
}
export function hasRequiredPermissions(granted, required = [], mode = "all") {
  if (!required.length) return true;
  return mode === "any" ? required.some(code => granted.includes(code)) : required.every(code => granted.includes(code));
}
