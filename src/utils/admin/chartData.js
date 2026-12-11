import { LABELS } from "../managementMetrics.js";

// Thiếu dữ liệu là null; số 0 hợp lệ được giữ nguyên.
export function countSeries(counts) {
  if (!counts || typeof counts !== "object" || Array.isArray(counts))
    return null;
  const rows = Object.entries(counts);
  if (
    !rows.length ||
    !rows.every(([, value]) => Number.isInteger(value) && value >= 0)
  )
    return null;
  return rows.map(([key, value]) => ({
    key,
    label: key === "CHECKED_IN" ? "Đã đến điểm hiến" : (LABELS[key] ?? "Khác"),
    value,
  }));
}

export function trendSeries(days, metric) {
  if (
    !Array.isArray(days) ||
    !["completedDonations", "collectedVolumeMl"].includes(metric)
  )
    return null;
  if (
    !days.every(
      (day) =>
        day &&
        typeof day.date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
        Number.isFinite(day[metric]) &&
        day[metric] >= 0,
    )
  )
    return null;
  return days.map((day) => ({ date: day.date, value: day[metric] }));
}
