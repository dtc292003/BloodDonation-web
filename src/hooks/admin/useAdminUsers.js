import { useState } from "react";
import useAuth from "../useAuth";
import useManagementResource from "../useManagementResource.js";
import { adminApi } from "../../api/admin/adminApi.js";
import { matchesText } from "../../utils/shared/searchText.js";
import { reasonValue } from "../../utils/adminRules.js";

// Quản lý bộ lọc, phân trang và thao tác trên tài khoản.
export function useAdminUsers() {
  const { userId } = useAuth();
  const r = useManagementResource("admin-users", adminApi.users);
  const [query, updateQuery] = useState("");
  const [role, updateRole] = useState("");
  const [status, updateStatus] = useState("");
  const [page, setPage] = useState(0);
  const [detail, setDetail] = useState(null);
  const [action, setAction] = useState(null);
  const [notice, setNotice] = useState("");

  function setQuery(value) {
    updateQuery(value);
    setPage(0);
  }

  function setRole(value) {
    updateRole(value);
    setPage(0);
  }

  function setStatus(value) {
    updateStatus(value);
    setPage(0);
  }

  // ID nội bộ chỉ dùng khi gọi API, tuyệt đối không dùng làm từ khóa tìm kiếm.
  const rows = (r.data ?? []).filter(
    (user) =>
      (!role || user.roleName === role) &&
      (!status || user.userStatus === status) &&
      matchesText(query, user.fullName, user.email),
  );
  const p = Math.min(page, Math.max(0, Math.ceil(rows.length / 20) - 1));

  function selectAction(next) {
    setNotice("");
    setAction(next);
  }

  async function submitDecision(reason) {
    if (!action?.u?.userId || !action?.a)
      throw new Error("Thao tác không hợp lệ.");
    await adminApi.userStatus(action.u.userId, action.a, reasonValue(reason));
    setNotice("Đã cập nhật trạng thái tài khoản.");
    r.retry();
  }

  return {
    r,
    query,
    setQuery,
    role,
    setRole,
    status,
    setStatus,
    setPage,
    detail,
    setDetail,
    action,
    setAction,
    notice,
    rows,
    p,
    userId,
    selectAction,
    submitDecision,
  };
}
