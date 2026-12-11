import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeSearch, matchesText } from "./src/utils/shared/searchText.js";
import { countSeries, trendSeries } from "./src/utils/admin/chartData.js";
import { buildPermissionChanges } from "./src/utils/admin/permissionChanges.js";
import { roleNavigation } from "./src/constants/managementNavigation.js";

// Tìm kiếm chỉ truyền tên/email; không tìm theo ID.
test("tìm kiếm tiếng Việt không dấu, không phân biệt hoa thường", () => {
  assert.equal(normalizeSearch("  Đỗ Tấn Cường  "), "do tan cuong");
  assert.equal(matchesText("CUONG", "Đỗ Tấn Cường", "test@example.test"), true);
  assert.equal(matchesText("EXAMPLE", "Tên khác", "test@example.test"), true);
  assert.equal(matchesText("456", "Tên khác", "test@example.test"), false);
});

test("tìm theo tên đơn vị, tên sự kiện hoặc tiêu đề", () => {
  assert.equal(matchesText("can tho", "Bệnh viện Cần Thơ"), true);
  assert.equal(matchesText("hien mau", "Ngày hội hiến máu"), true);
  assert.equal(matchesText("khong co", "Ngày hội hiến máu"), false);
});

test("biểu đồ phân biệt số 0 và dữ liệu thiếu", () => {
  assert.equal(countSeries(null), null);
  assert.equal(countSeries({}), null);
  assert.equal(countSeries({ USER: null }), null);
  assert.equal(countSeries({ USER: 0 })[0].value, 0);
});

test("chuỗi thời gian không tạo số liệu đăng ký hoặc check-in giả", () => {
  const days = [
    { date: "2026-12-10", completedDonations: 0, collectedVolumeMl: 0 },
  ];
  assert.equal(trendSeries(days, "checkIns"), null);
  assert.deepEqual(trendSeries(days, "completedDonations"), [
    { date: "2026-12-10", value: 0 },
  ]);
  assert.equal(trendSeries([null], "completedDonations"), null);
});

test("chỉ gửi quyền thay đổi, cấp trước thu hồi", () => {
  const own = [
    "ADMIN_MANAGE_ADMIN_PERMISSIONS",
    "ADMIN_MANAGE_USERS",
    "ADMIN_REVIEW_EVENTS",
  ];
  const granted = new Set(["ADMIN_MANAGE_USERS"]);
  assert.deepEqual(
    buildPermissionChanges(1, 2, own, granted, {
      ADMIN_MANAGE_USERS: false,
      ADMIN_REVIEW_EVENTS: true,
      ADMIN_MANAGE_ADMIN_PERMISSIONS: false,
    }),
    [
      { code: "ADMIN_REVIEW_EVENTS", checked: true },
      { code: "ADMIN_MANAGE_USERS", checked: false },
    ],
  );
});

test("không cấp quyền cho mình hoặc quyền không sở hữu", () => {
  const own = ["ADMIN_MANAGE_ADMIN_PERMISSIONS", "ADMIN_MANAGE_USERS"];
  assert.throws(() =>
    buildPermissionChanges(1, 1, own, new Set(), { ADMIN_MANAGE_USERS: true }),
  );
  assert.throws(() =>
    buildPermissionChanges(1, 2, own, new Set(), { ADMIN_VIEW_REPORTS: true }),
  );
});

test("menu quản trị viên chỉ xuất hiện với quyền quản lý tương ứng", () => {
  assert.equal(
    roleNavigation("ADMIN", []).some((item) => item.path === "/permissions"),
    false,
  );
  assert.equal(
    roleNavigation("ADMIN", ["ADMIN_MANAGE_ADMIN_PERMISSIONS"]).find(
      (item) => item.path === "/permissions",
    ).label,
    "Quản lý quản trị viên",
  );
});
