export const ROLES = Object.freeze({ USER: "USER", MEDICAL: "MEDICAL", STAFF: "STAFF", ADMIN: "ADMIN" });
export const ROLE_VALUES = Object.freeze(Object.values(ROLES));
export const ROLE_PATHS = Object.freeze({ USER: "/user", MEDICAL: "/medical", STAFF: "/staff", ADMIN: "/admin" });
export const ROLE_LABELS = Object.freeze({ USER: "Người dùng", MEDICAL: "Đơn vị y tế", STAFF: "Nhân viên y tế", ADMIN: "Quản trị viên" });
export const isValidRole = (role) => ROLE_VALUES.includes(role);
export const getRolePath = (role) => isValidRole(role) ? ROLE_PATHS[role] : null;
export const getRoleLabel = (role) => isValidRole(role) ? ROLE_LABELS[role] : "Không xác định";

// Role path is the account namespace; landing path is the login destination.
export const getRoleLandingPath = role => role === ROLES.USER ? "/" : getRolePath(role);
