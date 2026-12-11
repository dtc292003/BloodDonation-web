// Hiển thị Metrics; props được truyền từ màn hình cha.
import { formatNumber } from "../../../utils/managementMetrics.js";
export function Metrics({ items }) {
  return (
    <dl className="grid gap-y-5 border border-slate-200 bg-white py-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(([name, value, note]) => (
        <div
          key={name}
          className="min-w-0 px-5 sm:border-l sm:border-[#E2E6EB] sm:first:border-l-0"
        >
          <dt className="text-sm text-[#475569]">{name}</dt>
          <dd className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
            {formatNumber(value)}
          </dd>
          <dd className="mt-1 text-xs text-[#64748B]">{note}</dd>
        </div>
      ))}
    </dl>
  );
}
