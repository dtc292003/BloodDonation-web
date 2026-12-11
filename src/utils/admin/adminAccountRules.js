import { permissionCopy } from "../../constants/admin/permissionCopy.js";

export const ADMIN_MANAGER = "ADMIN_MANAGE_ADMIN_PERMISSIONS";
export const ADMIN_CODES = Object.keys(permissionCopy);

// Chỉ hiển thị quyền ADMIN hợp lệ mà người cấp đang sở hữu.
export function assignableCodes(catalog, own) {
  if (!own.includes(ADMIN_MANAGER)) return [];
  const allowed = new Set(
    catalog
      .filter((item) => item.allowedRole === "ADMIN")
      .map((item) => item.permissionCode),
  );
  return ADMIN_CODES.filter((code) => allowed.has(code) && own.includes(code));
}

export function invitationPayload(email, selected, allowed) {
  const normalized = email.trim().toLowerCase();
  if (
    normalized.length > 255 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)
  ) {
    throw new Error("Vui lòng nhập email hợp lệ.");
  }
  if (
    !selected.length ||
    selected.length > 6 ||
    new Set(selected).size !== selected.length ||
    selected.some(
      (code) => !ADMIN_CODES.includes(code) || !allowed.includes(code),
    )
  ) {
    throw new Error(
      "Vui lòng chọn từ 1 đến 6 quyền hợp lệ trong phạm vi của bạn.",
    );
  }
  return { email: normalized, permissionCodes: selected };
}

// Kiểm tra hiển thị nút; Backend vẫn kiểm tra trạng thái thật, cooldown và ADMIN cuối cùng.
export function canReissueAdmin(target, actorId, own) {
  return Boolean(
    target &&
    own.includes(ADMIN_MANAGER) &&
    String(target.userId) !== String(actorId) &&
    target.roleName === "ADMIN" &&
    target.employmentStatus === "ACTIVE" &&
    Array.isArray(target.permissionCodes) &&
    target.permissionCodes.every((code) => own.includes(code)) &&
    ((target.userStatus === "ACTIVE" && target.mustChangePassword === false) ||
      (target.userStatus === "PENDING_EMAIL" &&
        target.mustChangePassword === true)),
  );
}

export function validateAdminPage(data) {
  if (
    !data ||
    !Array.isArray(data.items) ||
    !Number.isSafeInteger(data.total) ||
    data.total < 0 ||
    !Number.isInteger(data.page) ||
    data.page < 0 ||
    !Number.isInteger(data.size) ||
    data.size < 1 ||
    data.items.length > data.size ||
    data.items.length > data.total ||
    data.items.some(
      (item) =>
        !item ||
        item.roleName !== "ADMIN" ||
        !Array.isArray(item.permissionCodes),
    )
  ) {
    throw new Error("Phản hồi danh sách quản trị viên không hợp lệ.");
  }
  return data;
}

export function deliveryNotice(result, operation) {
  const prefix =
    operation === "create" ? "Đã tạo tài khoản" : "Đã cấp lại mật khẩu tạm";
  const email = result.email;
  if (result.deliveryStatus === "SENT")
    return {
      warning: false,
      text: `${prefix} cho ${email}. Máy chủ email đã tiếp nhận thư gửi.`,
    };
  return {
    warning: true,
    text: `${prefix} cho ${email}, nhưng chưa xác nhận gửi email thành công. Không tạo lại tài khoản. Có thể cấp lại mật khẩu tạm sau ít nhất 60 giây.`,
  };
}
