// Quy tắc nghiệp vụ nội dung: hỗ trợ UI, không thay thế kiểm tra quyền và trạng thái tại Backend.
import { validId } from "./sharedRules.js";
export const CONTENT_TYPES = {
  NEWS: "Tin tức",
  KNOWLEDGE: "Kiến thức",
  ANNOUNCEMENT: "Thông báo",
  GUIDELINE: "Hướng dẫn",
  STORY: "Câu chuyện",
};
// Chủ bài mới được sửa/công bố nháp; ADMIN được ẩn bài đã công bố.
export const contentActions = (row, actorId) =>
  row?.contentStatus === "DRAFT" &&
  validId(actorId) &&
  String(row.creatorId) === String(actorId)
    ? ["EDIT", "PUBLISH"]
    : row?.contentStatus === "PUBLISHED"
      ? ["HIDE"]
      : [];
// DTO chỉ chứa ba trường đã chốt; không gửi trạng thái hoặc creatorId từ form.
export function contentPayload(form) {
  const title = form.title.trim();
  const body = form.body.trim();
  const contentType = form.contentType;
  if (
    !title ||
    title.length > 150 ||
    !body ||
    body.length > 15000 ||
    !Object.hasOwn(CONTENT_TYPES, contentType)
  ) {
    throw new Error(
      "Nhập tiêu đề (1–150 ký tự), nội dung (1–15000 ký tự) và loại bài viết hợp lệ.",
    );
  }
  return { title, body, contentType };
}
