import { useState } from "react";
import { trendSeries } from "../../../utils/admin/chartData.js";
import { formatNumber } from "../../../utils/managementMetrics.js";
import { ChartPanel } from "./ChartPanel.jsx";
import { TrendPlot } from "./TrendPlot.jsx";

// Chỉ hai chuỗi thời gian mà API thực sự cung cấp.
export function DonationActivityChart({ days }) {
  const [metric, setMetric] = useState("completedDonations");
  const rows = trendSeries(days, metric);
  const unit = metric === "completedDonations" ? "lượt hiến" : "mL";
  const total = rows?.reduce((sum, row) => sum + row.value, 0);
  return (
    <ChartPanel
      title="Hoạt động hiến máu theo ngày"
      description="Theo ngày hoàn thành lượt hiến"
      tools={
        <select
          aria-label="Chỉ số biểu đồ"
          className="min-h-9 border border-slate-300 bg-white px-2 text-xs"
          value={metric}
          onChange={(event) => setMetric(event.target.value)}
        >
          <option value="completedDonations">Lượt hiến</option>
          <option value="collectedVolumeMl">Thể tích (mL)</option>
        </select>
      }
    >
      {rows?.length ? (
        <>
          <p className="mb-3 text-2xl font-semibold tabular-nums">
            {formatNumber(total)}{" "}
            <span className="text-xs font-normal text-slate-500">{unit}</span>
          </p>
          <TrendPlot rows={rows} unit={unit} />
          {total === 0 && (
            <p className="text-center text-xs text-slate-500">
              Chưa ghi nhận {unit} trong khoảng thời gian đã chọn.
            </p>
          )}
          <details className="mt-3 text-xs text-slate-600">
            <summary className="cursor-pointer">Xem số liệu từng ngày</summary>
            <div className="mt-2 max-h-44 overflow-y-auto divide-y divide-slate-100">
              {rows.map((row, index) => (
                <div
                  key={`${row.date}-${index}`}
                  className="flex justify-between py-1.5"
                >
                  <span>{row.date.split("-").reverse().join("/")}</span>
                  <span>
                    {formatNumber(row.value)} {unit}
                  </span>
                </div>
              ))}
            </div>
          </details>
        </>
      ) : (
        <p className="py-12 text-center text-sm text-slate-500">
          Chưa có dữ liệu theo ngày.
        </p>
      )}
    </ChartPanel>
  );
}
