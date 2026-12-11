import { useCallback, useRef, useState } from "react";
import useManagementResource from "../useManagementResource.js";
import { notificationsApi } from "../../api/shared/notificationApi.js";
import { getApiErrorMessage } from "../../utils/apiError.js";

export function useNotifications(open) {
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef(false);
  const load = useCallback(
    (signal) => notificationsApi.notifications(page, signal),
    [page],
  );
  const r = useManagementResource(open ? `notifications:${page}` : null, load);
  const unread = useManagementResource(
    "notification-unread",
    notificationsApi.unread,
  );
  function refresh() {
    r.retry();
    unread.retry();
  }
  function prepareOpen() {
    setPage(0);
    setError("");
    refresh();
  }
  async function mark(id) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError("");
    try {
      if (id === null) await notificationsApi.readAll();
      else await notificationsApi.read(id);
      refresh();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  return {
    page,
    setPage,
    busy,
    error,
    r,
    unread,
    refresh,
    prepareOpen,
    mark,
    rows: r.data ?? [],
  };
}
