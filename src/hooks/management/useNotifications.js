// Quản lý dữ liệu, trạng thái và thao tác thông báo. API xác nhận thành công trước khi tải lại danh sách.
import { useCallback, useState } from "react";
import useManagementResource from "../useManagementResource.js";
import { notificationsApi } from "../../api/shared/notificationApi.js";
import { getApiErrorMessage } from "../../utils/apiError.js";
export function useNotifications() {
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const load = useCallback(
    (signal) => notificationsApi.notifications(page, signal),
    [page],
  );
  const r = useManagementResource(`notifications:${page}`, load);
  const unread = useManagementResource(
    "notification-unread",
    notificationsApi.unread,
  );
  const refresh = () => {
    r.retry();
    unread.retry();
  };
  // null biểu thị thao tác đọc tất cả; tải lại inbox và số chưa đọc sau thành công.
  async function mark(id) {
    if (busy) {
      return;
    }
    setBusy(true);
    setError("");
    try {
      if (id === null) {
        await notificationsApi.readAll();
      } else {
        await notificationsApi.read(id);
      }
      refresh();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  const rows = r.data ?? [];
  return { page, setPage, busy, error, r, unread, refresh, mark, rows };
}
