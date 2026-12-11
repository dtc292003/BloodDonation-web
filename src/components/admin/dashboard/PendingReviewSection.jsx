// Chỉ hiển thị hàng đợi được phép; số liệu được lấy riêng theo từng quyền.
import { adminApi } from "../../../api/admin/adminApi.js";
import { PendingRow } from "./PendingRow.jsx";
export function PendingReviewSection({ detailed, permissions }) {
  return (
    !detailed && (
      <section>
        <h2 className="mb-2 text-lg font-semibold">Công việc cần xử lý</h2>
        <div className="divide-y divide-[#E2E6EB] border-y border-[#E2E6EB] bg-white px-5">
          {permissions.includes("ADMIN_REVIEW_MEDICAL_UNITS") && (
            <PendingRow
              label="Hồ sơ đơn vị y tế"
              path="/admin/medical-units"
              load={adminApi.pendingUnits}
            />
          )}
          {permissions.includes("ADMIN_REVIEW_EVENTS") && (
            <PendingRow
              label="Sự kiện hiến máu"
              path="/admin/events"
              load={adminApi.pendingEvents}
            />
          )}
          {!permissions.some((x) =>
            ["ADMIN_REVIEW_MEDICAL_UNITS", "ADMIN_REVIEW_EVENTS"].includes(x),
          ) && (
            <p className="py-4 text-sm text-[#64748B]">
              Không có quyền xét duyệt hồ sơ hoặc sự kiện.
            </p>
          )}
        </div>
      </section>
    )
  );
}
