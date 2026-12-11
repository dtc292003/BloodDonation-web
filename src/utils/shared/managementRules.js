// Quy tắc nghiệp vụ dùng chung: hỗ trợ UI, không thay thế kiểm tra quyền và trạng thái tại Backend.
// ID của Backend là số nguyên dương int32; không chấp nhận chuỗi dùng làm đường dẫn.
export function validId(value) {
  return /^[1-9]\d*$/.test(String(value)) && Number(value) <= 2147483647;
}
// Chuẩn hóa lý do trước khi gửi; giới hạn mặc định 2000 ký tự.
export function reasonValue(reason, max = 2000) {
  const value = reason.trim();
  if (!value || value.length > max) {
    throw new Error(`Nhập lý do từ 1 đến ${max} ký tự.`);
  }
  return value;
}
// Sai kiểu response là lỗi hợp đồng API, không phải danh sách rỗng.
export const asList = (data) => {
  if (!Array.isArray(data)) {
    throw new Error("Phản hồi danh sách không hợp lệ.");
  }
  return data;
};
// Date-only giữ nguyên ngày; timestamp không có offset được hiểu theo giờ Việt Nam.
export const dateText = (value) => {
  if (!value) {
    return "—";
  }
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) {
    return "—";
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value.split("-").reverse().join("/");
  }
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(
    /(?:Z|[+-]\d\d:\d\d)$/.test(value) ? date : new Date(value + "+07:00"),
  );
};
