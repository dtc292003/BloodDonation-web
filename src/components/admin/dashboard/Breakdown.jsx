// Hiển thị Breakdown; props được truyền từ màn hình cha.
import { formatNumber, LABELS } from "../../../utils/managementMetrics.js";
export function Breakdown({ title, counts }) {
  return (
    <section className="space-y-3">
      <h3 className="font-medium">{title}</h3>
      <div className="divide-y divide-[#E2E6EB] border-y border-[#E2E6EB] bg-white">
        {counts && typeof counts === "object" ? (
          Object.entries(counts).map(([key, n]) => (
            <div
              key={key}
              className="flex justify-between gap-2 px-3 py-2.5 text-sm"
            >
              <span>{LABELS[key] ?? key}</span>
              <span className="tabular-nums font-medium">
                {formatNumber(n)}
              </span>
            </div>
          ))
        ) : (
          <p className="p-3 text-sm text-[#64748B]">Không có dữ liệu.</p>
        )}
      </div>
    </section>
  );
}
