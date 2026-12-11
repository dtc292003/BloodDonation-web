// Quản lý dữ liệu, trạng thái và thao tác sự kiện. API xác nhận thành công trước khi tải lại danh sách.
import { useState } from "react";
import useManagementResource from "../useManagementResource.js";
import { adminApi } from "../../api/admin/adminApi.js";
import { matchesText } from "../../utils/shared/searchText.js";

export function useAdminEvents() {
  const r = useManagementResource("pending-events", adminApi.pendingEvents);
  const [query, setQuery] = useState("");
  const rows = (r.data ?? []).filter((item) =>
    matchesText(query, item.eventName),
  );
  const [selected, setSelected] = useState(null);
  const [action, setAction] = useState(null);
  const [notice, setNotice] = useState("");
  const event = (r.data ?? []).find((x) => x.eventId === selected);
  // Approve không có body; reject bắt buộc có lý do theo DTO.
  const submitDecision = async (reason) => {
    if (action === "APPROVE") {
      await adminApi.approveEvent(event.eventId);
    } else {
      await adminApi.rejectEvent(event.eventId, reason);
    }
    setSelected(null);
    setNotice("Đã xử lý sự kiện.");
    r.retry();
  };
  return {
    r,
    rows,
    query,
    setQuery,
    setSelected,
    action,
    setAction,
    notice,
    event,
    submitDecision,
  };
}
