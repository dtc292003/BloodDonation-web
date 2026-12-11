import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { popoverPosition } from "./src/utils/shared/popoverPosition.js";
import { validateOwnMedicalUnit } from "./src/utils/medical/medicalUnitRules.js";
import { roleNavigation } from "./src/constants/managementNavigation.js";

const viewport = { width: 1200, height: 800 };
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
test("Menu ở hàng cuối mở lên trên, không tràn viewport", () => {
  const p = popoverPosition({ top: 710, bottom: 750, right: 1190 }, viewport, {
    width: 236,
    height: 180,
  });
  assert.equal(p.top, 522);
  assert.ok(p.left + p.width <= 1192);
});
test("Menu nhỏ không tràn trái, có khoảng cuộn", () => {
  const p = popoverPosition(
    { top: 40, bottom: 80, right: 40 },
    { width: 320, height: 400 },
    { width: 416, height: 500 },
  );
  assert.equal(p.left, 8);
  assert.equal(p.width, 304);
  assert.equal(p.maxHeight, 304);
});
test("Notification drawer trên mobile căn phải, dưới header", () => {
  const p = popoverPosition(
    { top: 10, bottom: 54, right: 270 },
    { width: 375, height: 720 },
    { width: 416, height: 400, drawer: true },
  );
  assert.equal(p.mobile, true);
  assert.equal(p.left, 8);
  assert.equal(p.top, 62);
});
test("Hồ sơ chỉ nhận dữ liệu chính chủ và ID hợp lệ", () => {
  const unit = { medicalUnitId: 3, userId: 7 };
  assert.equal(validateOwnMedicalUnit(unit, "7"), unit);
  for (const bad of [
    null,
    {},
    { ...unit, userId: 8 },
    { ...unit, medicalUnitId: 0 },
  ])
    assert.throws(() => validateOwnMedicalUnit(bad, 7));
  assert.throws(() => validateOwnMedicalUnit(unit, null));
});
test("Hồ sơ đơn vị rời Sidebar, chỉ hiện trong menu MEDICAL", () => {
  assert.equal(roleNavigation("MEDICAL", []).length, 6);
  for (const role of ["ADMIN", "MEDICAL", "STAFF", "USER"])
    assert.ok(!roleNavigation(role, []).some((x) => x.path === "/unit"));
  assert.match(
    read("./src/components/management/WorkspaceAccountMenu.jsx"),
    /role === "MEDICAL"/,
  );
});
test("Header không chuyển trang thông báo, route cũ redirect", () => {
  const header = read("./src/components/management/ManagementHeader.jsx");
  assert.match(header, /<NotificationPopover\s*\/>/);
  assert.doesNotMatch(header, /to=.*notifications/);
  for (const file of ["AdminRoutes", "MedicalStaffRoutes"])
    assert.doesNotMatch(read(`./src/routes/${file}.jsx`), /NotificationsPage/);
});
test("API hồ sơ MEDICAL không nhận ID do client chọn", () => {
  assert.match(
    read("./src/api/shared/medicalUnitApi.js"),
    /me: \(signal\) => get\("\/medical-units\/me", signal\)/,
  );
  assert.doesNotMatch(
    read("./src/hooks/medical/useMedicalUnit.js"),
    /getDashboard|medicalUnitApi\.unit\(/,
  );
});
