import { useCallback, useState } from "react";
import useAuth from "../useAuth";
import useManagementResource from "../useManagementResource.js";
import { adminApi } from "../../api/admin/adminApi.js";
import { adminAccountsApi } from "../../api/admin/adminAccountsApi.js";
import {
  ADMIN_MANAGER,
  assignableCodes,
  deliveryNotice,
} from "../../utils/admin/adminAccountRules.js";

const SIZE = 20;
export function useAdminPermissions() {
  const { userId, permissions } = useAuth();
  const mayManage = permissions.includes(ADMIN_MANAGER);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState({ query: "", page: 0 });
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState(null);
  const load = useCallback(
    (signal) =>
      adminAccountsApi.admins(filter.query, filter.page, SIZE, signal),
    [filter.query, filter.page],
  );
  const users = useManagementResource(
    mayManage ? `admins:${userId}:${filter.page}:${filter.query}` : null,
    load,
  );
  const catalog = useManagementResource(
    mayManage ? `admin-catalog:${userId}` : null,
    adminApi.catalog,
  );
  const allowed = assignableCodes(catalog.data ?? [], permissions);

  function search(event) {
    event.preventDefault();
    const keyword = query.trim().slice(0, 255);
    if (filter.query === keyword && filter.page === 0) users.retry();
    else setFilter({ query: keyword, page: 0 });
  }
  function changePage(page) {
    setFilter((previous) => ({ ...previous, page }));
  }
  function openDialog(type, target = null) {
    setNotice(null);
    setDialog({ type, target });
  }
  function completed(result, operation) {
    setNotice(deliveryNotice(result, operation));
    setDialog(null);
    users.retry();
  }
  return {
    userId,
    permissions,
    mayManage,
    users,
    catalog,
    allowed,
    query,
    setQuery,
    filter,
    search,
    changePage,
    dialog,
    openDialog,
    closeDialog: () => setDialog(null),
    notice,
    completed,
    refresh: () => {
      users.retry();
      catalog.retry();
    },
  };
}
