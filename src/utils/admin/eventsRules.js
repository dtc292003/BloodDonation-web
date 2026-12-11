// Quy tắc nghiệp vụ sự kiện: hỗ trợ UI, không thay thế kiểm tra quyền và trạng thái tại Backend.
// Chỉ duyệt hoặc từ chối sự kiện còn PENDING và DRAFT.
export const eventActions = (event) =>
  event?.approvalStatus === "PENDING" && event.eventStatus === "DRAFT"
    ? ["APPROVE", "REJECT"]
    : [];
