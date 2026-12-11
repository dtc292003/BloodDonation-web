// Quy tắc nghiệp vụ nội dung: hỗ trợ UI, không thay thế kiểm tra quyền và trạng thái tại Backend.
import { validId } from "../shared/managementRules.js";
export { CONTENT_TYPES, contentPayload } from "../shared/contentRules.js";
// Chủ bài mới được sửa/công bố nháp; ADMIN được ẩn bài đã công bố.
export const contentActions = (row, actorId) =>
  row?.contentStatus === "DRAFT" &&
  validId(actorId) &&
  String(row.creatorId) === String(actorId)
    ? ["EDIT", "PUBLISH"]
    : row?.contentStatus === "PUBLISHED"
      ? ["HIDE"]
      : [];
