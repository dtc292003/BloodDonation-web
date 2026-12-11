import { formatNumber } from "../../../utils/managementMetrics.js";

// SVG dùng tỷ lệ theo giá trị thật, giữ đường 0 nếu không có lượt hiến.
export function TrendPlot({ rows, unit }) {
  const width = 680;
  const height = 220;
  const left = 65;
  const right = 660;
  const bottom = 182;
  const top = 18;
  const max = Math.max(1, ...rows.map((row) => row.value));
  const step = Math.max(1, Math.ceil(max / 4));
  const ceiling = step * 4;
  const x = (index) =>
    left + ((right - left) * index) / Math.max(1, rows.length - 1);
  const y = (value) => bottom - ((bottom - top) * value) / ceiling;
  const points = rows
    .map((row, index) => `${x(index)},${y(row.value)}`)
    .join(" ");
  const indices = [
    ...new Set([0, Math.floor((rows.length - 1) / 2), rows.length - 1]),
  ];
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      role="img"
      aria-label={`Biểu đồ ${unit} theo ngày`}
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <g key={index}>
          <line
            x1={left}
            x2={right}
            y1={y(index * step)}
            y2={y(index * step)}
            stroke="#E2E8F0"
          />
          <text
            x={left - 9}
            y={y(index * step) + 4}
            fontSize="11"
            textAnchor="end"
            fill="#64748b"
          >
            {formatNumber(index * step)}
          </text>
        </g>
      ))}
      <polyline
        points={points}
        fill="none"
        stroke="#B4232D"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {rows.length === 1 && (
        <circle cx={x(0)} cy={y(rows[0].value)} r="3.5" fill="#B4232D" />
      )}
      {rows.map((row, index) => (
        <circle
          key={`${row.date}-${index}`}
          cx={x(index)}
          cy={y(row.value)}
          r="4"
          fill="transparent"
        >
          <title>
            {row.date.split("-").reverse().join("/")}: {formatNumber(row.value)}{" "}
            {unit}
          </title>
        </circle>
      ))}
      {indices.map((index) => (
        <text
          key={index}
          x={x(index)}
          y="204"
          textAnchor={
            index === 0 ? "start" : index === rows.length - 1 ? "end" : "middle"
          }
          fontSize="11"
          fill="#64748b"
        >
          {rows[index].date.slice(5).split("-").reverse().join("/")}
        </text>
      ))}
    </svg>
  );
}
