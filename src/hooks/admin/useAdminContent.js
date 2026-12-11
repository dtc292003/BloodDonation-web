// Quản lý dữ liệu, trạng thái và thao tác nội dung. API xác nhận thành công trước khi tải lại danh sách.
import { useCallback, useState } from "react";
import useAuth from "../useAuth";
import useManagementResource from "../useManagementResource.js";
import { adminApi } from "../../api/admin/adminApi.js";
import { matchesText } from "../../utils/shared/searchText.js";

export function useAdminContent() {
  const { userId } = useAuth();
  const [page, setPage] = useState(0);
  const [editor, setEditor] = useState(null);
  const [detail, setDetail] = useState(null);
  const [action, setAction] = useState(null);
  const [notice, setNotice] = useState("");
  const load = useCallback((signal) => adminApi.contents(page, signal), [page]);
  const r = useManagementResource(`content-list:${page}`, load);
  const [query, setQuery] = useState("");
  const rows = (r.data ?? []).filter((item) => matchesText(query, item.title));
  const hasNext = r.data?.length === 20;
  // Vòng đời bài viết do Backend kiểm soát; không cập nhật giả trạng thái ở UI.
  const submitDecision = async () => {
    if (action.a === "PUBLISH") {
      await adminApi.publish(action.item.contentId);
    } else {
      await adminApi.hide(action.item.contentId);
    }
    setNotice("Đã cập nhật nội dung.");
    r.retry();
  };
  return {
    userId,
    query,
    setQuery,
    hasNext,
    page,
    setPage,
    editor,
    setEditor,
    detail,
    setDetail,
    action,
    setAction,
    notice,
    setNotice,
    r,
    rows,
    submitDecision,
  };
}
