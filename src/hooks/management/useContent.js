// Quản lý dữ liệu, trạng thái và thao tác nội dung. API xác nhận thành công trước khi tải lại danh sách.
import { useCallback, useState } from "react";
import useAuth from "../useAuth";
import useManagementResource from "../useManagementResource.js";
import { contentApi } from "../../api/shared/contentApi.js";
import { contentApi as adminContentApi } from "../../api/admin/contentApi.js";
import { contentActions } from "../../utils/shared/contentRules.js";
import { matchesText } from "../../utils/shared/searchText.js";

export function useContent() {
  const { userId, role } = useAuth();
  const [page, setPage] = useState(0);
  const [editor, setEditor] = useState(null);
  const [detail, setDetail] = useState(null);
  const [action, setAction] = useState(null);
  const [notice, setNotice] = useState("");
  const load = useCallback(
    (signal) => contentApi.contents(page, signal),
    [page],
  );
  const r = useManagementResource(`content-list:${page}`, load);
  const [query, setQuery] = useState("");
  const rows = (r.data ?? []).filter((item) => matchesText(query, item.title));
  const hasNext = r.data?.length === 20;
  // Vòng đời bài viết do Backend kiểm soát; không cập nhật giả trạng thái ở UI.
  const submitDecision = async () => {
    if (!contentActions(action.item, userId, role).includes(action.a))
      throw new Error("Thao tác không được phép.");
    if (action.a === "PUBLISH") {
      await contentApi.publish(action.item.contentId);
    } else {
      await adminContentApi.hide(action.item.contentId);
    }
    setNotice("Đã cập nhật nội dung.");
    r.retry();
  };
  return {
    userId,
    role,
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
