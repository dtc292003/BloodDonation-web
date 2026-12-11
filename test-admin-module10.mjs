import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ADMIN_MANAGER,
  ADMIN_CODES,
  assignableCodes,
  invitationPayload,
  canReissueAdmin,
  validateAdminPage,
  deliveryNotice,
} from "./src/utils/admin/adminAccountRules.js";
const own = [ADMIN_MANAGER, "ADMIN_MANAGE_USERS", "ADMIN_REVIEW_MEDICAL_UNITS"];
const catalog = [
  ...ADMIN_CODES.map((permissionCode) => ({
    permissionCode,
    allowedRole: "ADMIN",
  })),
  { permissionCode: "STAFF_CHECK_IN", allowedRole: "STAFF" },
];
const target = {
  userId: 2,
  roleName: "ADMIN",
  employmentStatus: "ACTIVE",
  userStatus: "ACTIVE",
  mustChangePassword: false,
  permissionCodes: ["ADMIN_MANAGE_USERS"],
};
test("chỉ cấp quyền đang sở hữu", () =>
  assert.deepEqual(assignableCodes(catalog, own), [own[1], own[2], own[0]]));
test("thiếu quyền quản lý không cấp được tài khoản", () =>
  assert.deepEqual(assignableCodes(catalog, [own[1]]), []));
test("chuẩn hóa email và đúng hai quyền", () =>
  assert.deepEqual(invitationPayload(" B@Example.test ", own.slice(1), own), {
    email: "b@example.test",
    permissionCodes: own.slice(1),
  }));
test("từ chối email sai hoặc thiếu quyền", () => {
  assert.throws(() => invitationPayload("abc", own, own));
  assert.throws(() => invitationPayload("a@b.test", [], own));
});
test("từ chối quyền trùng, STAFF và vượt phạm vi", () => {
  for (const codes of [
    [own[1], own[1]],
    ["STAFF_CHECK_IN"],
    ["ADMIN_VIEW_REPORTS"],
  ])
    assert.throws(() => invitationPayload("a@b.test", codes, own));
});
test("cấp lại cho tài khoản active hoặc chờ đổi mật khẩu", () => {
  assert.equal(canReissueAdmin(target, 1, own), true);
  assert.equal(
    canReissueAdmin(
      { ...target, userStatus: "PENDING_EMAIL", mustChangePassword: true },
      1,
      own,
    ),
    true,
  );
});
test("không cấp lại cho chính mình hoặc tài khoản khóa", () => {
  assert.equal(canReissueAdmin(target, 2, own), false);
  assert.equal(
    canReissueAdmin({ ...target, userStatus: "LOCKED" }, 1, own),
    false,
  );
});
test("không cấp lại nếu thiếu quyền hoặc nhân sự ngừng hoạt động", () => {
  assert.equal(canReissueAdmin(target, 1, [ADMIN_MANAGER]), false);
  assert.equal(
    canReissueAdmin({ ...target, employmentStatus: "INACTIVE" }, 1, own),
    false,
  );
});
test("chấp nhận phân trang đúng contract", () => {
  const page = { items: [target], total: 1, page: 0, size: 20 };
  assert.equal(validateAdminPage(page), page);
});
test("phản hồi lỗi không biến thành danh sách rỗng", () => {
  assert.throws(() => validateAdminPage([]));
  assert.throws(() =>
    validateAdminPage({ items: [target], total: 0, page: 0, size: 20 }),
  );
});
test("SENT chỉ xác nhận máy chủ tiếp nhận", () =>
  assert.equal(
    deliveryNotice({ email: "a@b.test", deliveryStatus: "SENT" }, "create")
      .warning,
    false,
  ));
test("FAILED/PENDING không hướng dẫn tạo lại", () => {
  for (const status of ["FAILED", "PENDING"]) {
    const result = deliveryNotice(
      { email: "a@b.test", deliveryStatus: status },
      "create",
    );
    assert.equal(result.warning, true);
    assert.match(result.text, /Không tạo lại tài khoản/);
  }
});
