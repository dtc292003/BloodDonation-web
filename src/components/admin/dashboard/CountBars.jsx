import { countSeries } from "../../../utils/admin/chartData.js";
import { formatNumber } from "../../../utils/managementMetrics.js";
import { ChartPanel } from "./ChartPanel.jsx";

// Thanh ngang có nhãn và số trực tiếp, tránh chỉ phân biệt bằng màu.
export function CountBars({
  title,
  counts,
  description = "Trong khoảng thời gian đã chọn",
}) {
  const rows = countSeries(counts);
  const max = Math.max(1, ...(rows ?? []).map((item) => item.value));
  return (
    <ChartPanel title={title} description={description}>
      {rows === null ? (
        <p className="py-8 text-sm text-slate-500">Chưa có dữ liệu.</p>
      ) : (
        <div className="space-y-3">
          {!rows.length && (
            <p className="text-sm text-slate-500">
              Không có dữ liệu trong nhóm này.
            </p>
          )}
          {rows.map((item) => (
            <div
              key={item.key}
              className="grid grid-cols-[minmax(85px,1fr)_minmax(60px,2fr)_auto] items-center gap-3 text-xs"
            >
              <span className="text-slate-600">{item.label}</span>
              <div className="h-2.5 bg-slate-100">
                <div
                  className="h-full bg-[#52738E]"
                  style={{ width: `${(item.value / max) * 100}%` }}
                />
              </div>
              <span className="min-w-8 text-right font-medium tabular-nums">
                {formatNumber(item.value)}
              </span>
            </div>
          ))}
        </div>
      )}
    </ChartPanel>
  );
}
