import { countSeries } from "../../../utils/admin/chartData.js";
import { formatNumber } from "../../../utils/managementMetrics.js";
import { ChartPanel } from "./ChartPanel.jsx";

const palette = [
  "#B4232D",
  "#355E83",
  "#698D81",
  "#C49152",
  "#8895A7",
  "#596579",
];

// Con số và tỷ lệ lấy trực tiếp từ dữ liệu; không vẽ vòng giả khi tổng bằng 0.
export function CountDonut({ title, counts }) {
  const rows = countSeries(counts);
  const total = rows?.reduce((sum, item) => sum + item.value, 0);
  return (
    <ChartPanel title={title} description="Số liệu hiện tại">
      {rows === null ? (
        <p className="py-12 text-center text-sm text-slate-500">
          Chưa có dữ liệu.
        </p>
      ) : (
        <div className="grid items-center gap-5 sm:grid-cols-[140px_1fr] xl:grid-cols-1 2xl:grid-cols-[140px_1fr]">
          <svg
            viewBox="0 0 120 120"
            className="mx-auto w-36"
            role="img"
            aria-label={`Tổng ${formatNumber(total)}`}
          >
            <circle
              cx="60"
              cy="60"
              r="44"
              fill="none"
              stroke="#E8EDF2"
              strokeWidth="15"
            />
            {total > 0 &&
              rows.map((item, index) => {
                const part = (item.value / total) * 100;
                const start =
                  (rows
                    .slice(0, index)
                    .reduce((sum, row) => sum + row.value, 0) /
                    total) *
                  100;
                return (
                  part > 0 && (
                    <circle
                      key={item.key}
                      cx="60"
                      cy="60"
                      r="44"
                      fill="none"
                      pathLength="100"
                      stroke={palette[index % palette.length]}
                      strokeWidth="15"
                      strokeDasharray={`${part} ${100 - part}`}
                      strokeDashoffset={-start}
                      transform="rotate(-90 60 60)"
                    >
                      <title>
                        {item.label}: {item.value}
                      </title>
                    </circle>
                  )
                );
              })}
            <text
              x="60"
              y="59"
              textAnchor="middle"
              fontSize="20"
              fontWeight="600"
              fill="#1e293b"
            >
              {formatNumber(total)}
            </text>
            <text
              x="60"
              y="74"
              textAnchor="middle"
              fontSize="10"
              fill="#64748b"
            >
              Tổng cộng
            </text>
          </svg>
          <div className="space-y-2.5">
            {rows.map((item, index) => (
              <div key={item.key} className="flex items-center gap-2 text-xs">
                <span
                  className="size-2.5 shrink-0"
                  style={{ backgroundColor: palette[index % palette.length] }}
                />
                <span className="flex-1 text-slate-600">{item.label}</span>
                <span className="font-medium tabular-nums">
                  {formatNumber(item.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </ChartPanel>
  );
}
