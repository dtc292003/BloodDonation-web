import { formatNumber } from "../../../utils/managementMetrics.js";
import { ChartPanel } from "./ChartPanel.jsx";

// Các số đếm tác nghiệp riêng, không dùng để suy ra tỷ lệ chuyển đổi.
export function OperationalCounts({ period }) {
  const rows = [
    ["Đã đến điểm hiến", period.checkIns],
    ["Đã khám sàng lọc", period.screenings],
    ["Kết nối hoàn thành", period.completedMatches],
    ["Kết quả xét nghiệm đã công bố", period.publishedBloodTests],
  ];
  return (
    <ChartPanel title="Các hoạt động khác">
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-slate-600">{label}</dt>
            <dd className="mt-1 text-xl font-semibold">
              {formatNumber(value)}
            </dd>
          </div>
        ))}
      </dl>
    </ChartPanel>
  );
}
