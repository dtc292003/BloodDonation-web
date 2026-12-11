// Thành phần UI dùng chung, không chứa nghiệp vụ riêng của màn hình.
import { LABELS } from "../../../utils/managementMetrics.js";
export function Status({ value }) {
  const color = [
    "ACTIVE",
    "APPROVED",
    "PUBLISHED",
    "COMPLETED",
    "FULFILLED",
    "ACCEPTED",
  ].includes(value)
    ? "bg-emerald-600"
    : ["LOCKED", "REJECTED", "SUSPENDED", "CANCELLED", "EMERGENCY"].includes(
          value,
        )
      ? "bg-[#B4232D]"
      : ["PENDING", "PENDING_EMAIL", "PENDING_APPROVAL", "URGENT"].includes(
            value,
          )
        ? "bg-amber-500"
        : "bg-slate-400";
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm">
      <span
        aria-hidden="true"
        className={`size-2 shrink-0 rounded-full ${color}`}
      />
      {(value === "CHECKED_IN" ? "Đã đến điểm hiến" : LABELS[value]) ??
        { PUBLISHED: "Đã công bố", HIDDEN: "Đã ẩn" }[value] ??
        "Chưa xác định"}
    </span>
  );
}
