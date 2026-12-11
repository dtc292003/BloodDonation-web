// Giữ hợp đồng đã kiểm tra của bản ADMIN trước; định dạng lại để dễ bảo trì.
import { PERMISSIONS as P } from "./permissions.js";
const entry = (label, icon, permissions = [], path = null) => ({
  label,
  icon,
  permissions,
  path,
});
export const NAVIGATION = {
  ADMIN: [
    entry("Tổng quan", "dashboard", [], ""),
    entry("Quản lý tài khoản", "group", [P.ADMIN_MANAGE_USERS], "/users"),
    entry(
      "Đơn vị y tế",
      "local_hospital",
      [P.ADMIN_REVIEW_MEDICAL_UNITS],
      "/medical-units",
    ),
    entry("Sự kiện hiến máu", "event", [P.ADMIN_REVIEW_EVENTS], "/events"),
    entry("Quản lý bài viết", "article", [P.ADMIN_MANAGE_CONTENT], "/contents"),
    entry(
      "Quản lý quản trị viên",
      "admin_panel_settings",
      [P.ADMIN_MANAGE_ADMIN_PERMISSIONS],
      "/permissions",
    ),
    entry(
      "Thống kê hoạt động",
      "monitoring",
      [P.ADMIN_VIEW_REPORTS],
      "/reports",
    ),
  ],
  MEDICAL: [
    entry("Tổng quan", "dashboard", [], ""),
    entry("Nhân sự", "group", [], "/employees"),
    entry("Sự kiện hiến máu", "event", [], "/events"),
    entry("Yêu cầu máu", "bloodtype", [], "/blood-requests"),
    entry("Nội dung", "article", [], "/contents"),
    entry("Thống kê & báo cáo", "monitoring", [], "/reports"),
  ],
  STAFF: [
    entry("Tổng quan", "dashboard", [], ""),
    entry("Sự kiện", "event", [P.STAFF_MANAGE_EVENTS]),
    entry("Xét duyệt đăng ký", "fact_check", [P.STAFF_REVIEW_REGISTRATIONS]),
    entry("Check-in", "qr_code_scanner", [P.STAFF_CHECK_IN]),
    entry("Khám sàng lọc", "stethoscope", [P.STAFF_HEALTH_SCREENING]),
    entry("Phiếu hiến", "bloodtype", [P.STAFF_RECORD_DONATIONS]),
    entry("Xét nghiệm", "science", [
      P.STAFF_RECORD_BLOOD_TESTS,
      P.STAFF_PUBLISH_BLOOD_TESTS,
    ]),
    entry("Yêu cầu máu", "volunteer_activism", [P.STAFF_MANAGE_BLOOD_REQUESTS]),
  ],
};
export const roleNavigation = (role, permissions = []) =>
  (NAVIGATION[role] ?? []).filter(
    (item) =>
      !item.permissions.length ||
      item.permissions.some((code) => permissions.includes(code)),
  );
export const STAFF_QUEUES = [
  {
    key: "screening",
    title: "Khám sàng lọc tại sự kiện",
    icon: "stethoscope",
    path: "/health-screenings/queue",
    permissions: [P.STAFF_HEALTH_SCREENING],
  },
  {
    key: "matchScreening",
    title: "Khám sàng lọc theo kết nối",
    icon: "medical_services",
    path: "/health-screenings/matches/queue",
    permissions: [P.STAFF_HEALTH_SCREENING],
  },
  {
    key: "donations",
    title: "Hàng đợi ghi nhận hiến",
    icon: "bloodtype",
    path: "/donation-records/queue",
    permissions: [P.STAFF_RECORD_DONATIONS],
  },
  {
    key: "tests",
    title: "Hàng đợi xét nghiệm",
    icon: "science",
    path: "/blood-tests/queue",
    permissions: [P.STAFF_RECORD_BLOOD_TESTS, P.STAFF_PUBLISH_BLOOD_TESTS],
  },
];
export const staffQueues = (permissions = []) =>
  STAFF_QUEUES.filter((item) =>
    item.permissions.some((code) => permissions.includes(code)),
  );
