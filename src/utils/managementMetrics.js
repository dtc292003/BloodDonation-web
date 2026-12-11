export const formatNumber = (value) =>
  typeof value === "number" && Number.isFinite(value)
    ? new Intl.NumberFormat("vi-VN").format(value)
    : "—";
export function sumCounts(map) {
  if (!map || typeof map !== "object" || Array.isArray(map)) return null;
  const values = Object.values(map);
  return values.every((v) => Number.isInteger(v) && v >= 0)
    ? values.reduce((a, b) => a + b, 0)
    : null;
}
export function queueCount(data) {
  if (Number.isInteger(data?.totalElements) && data.totalElements >= 0)
    return { value: data.totalElements, label: "Tổng bản ghi" };
  const list = Array.isArray(data) ? data : data?.content;
  if (Array.isArray(list))
    return { value: list.length, label: "Bản ghi trả về" };
  return null;
}
export function validatePeriod(from, to) {
  const valid = (value) =>
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value &&
    value >= "1900-01-01" &&
    value <= "9998-12-31";
  if (!valid(from) || !valid(to)) return "Chọn hai ngày hợp lệ.";
  const days = (Date.parse(to) - Date.parse(from)) / 86400000 + 1;
  return days < 1
    ? "Ngày kết thúc phải từ ngày bắt đầu trở đi."
    : days > 366
      ? "Khoảng thời gian không quá 366 ngày."
      : "";
}
export function defaultPeriod(now = new Date()) {
  const to = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const from = new Date(Date.parse(to) - 29 * 86400000)
    .toISOString()
    .slice(0, 10);
  return { from, to };
}
export const LABELS = {
  USER: "Người dân",
  MEDICAL: "Đơn vị y tế",
  STAFF: "Nhân viên",
  ADMIN: "Quản trị viên",
  ACTIVE: "Hoạt động",
  LOCKED: "Đã khóa",
  PENDING_EMAIL: "Chờ xác thực email",
  PENDING_APPROVAL: "Chờ xét duyệt",
  APPROVED: "Đã duyệt",
  PENDING: "Chờ xử lý",
  REJECTED: "Từ chối",
  INACTIVE: "Ngừng hoạt động",
  SUSPENDED: "Đình chỉ",
  LEFT: "Đã nghỉ",
  DRAFT: "Bản nháp",
  OPEN: "Đang mở",
  IN_PROGRESS: "Đang diễn ra",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã hủy",
  CHECKED_IN: "Đã check-in",
  FULFILLED: "Đã đủ người hiến",
  EXPIRED: "Hết hạn",
  ACCEPTED: "Đã chấp nhận",
  NOT_COMPLETED: "Chưa hoàn thành",
  WHOLE_BLOOD: "Máu toàn phần",
  PLATELETS: "Tiểu cầu",
  PLASMA: "Huyết tương",
  OTHER: "Khác",
  EVENT: "Sự kiện",
  MATCH: "Kết nối",
  CLOSED: "Đã đóng",
  NORMAL: "Bình thường",
  URGENT: "Cấp thiết",
  EMERGENCY: "Khẩn cấp",
  INVITATION: "Lời mời",
  APPLICATION: "Đăng ký hỗ trợ",
  MEDICAL_VERIFIED: "Y tế xác minh",
  SELF_REPORTED: "Tự khai báo",
  UNKNOWN: "Chưa xác định",
};
