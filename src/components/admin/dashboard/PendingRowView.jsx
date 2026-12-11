// Bố cục báo cáo: ghép các thành phần, nhận dữ liệu từ hook.
import { Link } from "react-router";
import { formatNumber } from "../../../utils/managementMetrics.js";
export function PendingRowView({ label, path, r }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-4">
      <div>
        <Link
          to={path}
          className="font-medium text-[#263445] hover:text-[#B4232D]"
        >
          {label}
        </Link>
        <p className="mt-1 text-xs text-[#64748B]">
          {r.loading ? "Đang tải…" : r.error ? r.error : "Hồ sơ đang chờ xử lý"}
        </p>
        {r.error && (
          <button
            type="button"
            onClick={r.retry}
            className="mt-1 text-xs text-[#B4232D] underline"
          >
            Thử lại
          </button>
        )}
      </div>
      <div className="flex items-center gap-4">
        <span className="text-lg font-semibold tabular-nums">
          {r.data ? formatNumber(r.data.length) : "—"}
        </span>
        <Link
          className="text-sm font-medium text-[#B4232D] hover:underline"
          to={path}
        >
          Xử lý
        </Link>
      </div>
    </div>
  );
}
