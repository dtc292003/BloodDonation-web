import { canChangePermission } from "./permissionsRules.js";

// Tính các quyền thực sự thay đổi; kiểm tra quyền người thực hiện trước khi gửi.
export function buildPermissionChanges(actorId, targetId, own, current, draft) {
  return Object.entries(draft)
    .filter(([code, checked]) => current.has(code) !== checked)
    .map(([code, checked]) => {
      if (!canChangePermission(actorId, targetId, own, code)) {
        throw new Error("Bạn không được thay đổi quyền này.");
      }
      return { code, checked };
    })
    .sort((a, b) => Number(b.checked) - Number(a.checked));
}
