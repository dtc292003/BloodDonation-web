// Quy tắc nghiệp vụ tài khoản: hỗ trợ UI, không thay thế kiểm tra quyền và trạng thái tại Backend.
import { validId } from "../shared/managementRules.js";
// Không khóa/mở khóa ADMIN hoặc chính mình. Chỉ cho phép chuyển trạng thái hợp lệ.
export function userActions(user, actorId) {
  if (
    !user ||
    !validId(user.userId) ||
    String(user.userId) === String(actorId) ||
    !["USER", "MEDICAL", "STAFF"].includes(user.roleName)
  ) {
    return [];
  }
  return user.userStatus === "ACTIVE"
    ? ["LOCK"]
    : user.userStatus === "LOCKED" && user.emailVerified === true
      ? ["UNLOCK"]
      : [];
}
