// Quản lý dữ liệu, trạng thái và thao tác báo cáo. API xác nhận thành công trước khi tải lại danh sách.
import { useCallback, useState } from "react";
import useAuth from "../useAuth";
import useManagementResource from "../useManagementResource.js";
import { getDashboard } from "../../api/managementApi.js";
import {
  defaultPeriod,
  validatePeriod,
} from "../../utils/managementMetrics.js";
export function useAdminDashboard({ detailed = false }) {
  const { permissions, fullName, userId } = useAuth();
  // ADMIN thiếu quyền báo cáo vẫn được truy cập tổng quan, không gọi report API.
  const mayReport = permissions.includes("ADMIN_VIEW_REPORTS");
  const [period, setPeriod] = useState(defaultPeriod);
  const [draft, setDraft] = useState(period);
  const [validation, setValidation] = useState("");
  const load = useCallback(
    (signal) => getDashboard("ADMIN", period, signal),
    [period],
  );
  const r = useManagementResource(
    mayReport ? `${userId}:admin:${period.from}:${period.to}` : null,
    load,
  );
  const a = r.data?.adminSnapshot;
  const p = r.data?.period;
  // Chỉ thay kỳ sau khi xác thực ngày; chọn lại cùng kỳ sẽ tải lại.
  function apply(e) {
    e.preventDefault();
    const error = validatePeriod(draft.from, draft.to);
    setValidation(error);
    if (!error) {
      if (draft.from === period.from && draft.to === period.to) {
        r.retry();
      } else {
        setPeriod({ ...draft });
      }
    }
  }
  return {
    detailed,
    permissions,
    fullName,
    mayReport,
    period,
    draft,
    setDraft,
    validation,
    r,
    a,
    p,
    apply,
  };
}
