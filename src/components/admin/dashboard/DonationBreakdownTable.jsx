import { formatNumber, LABELS } from "../../../utils/managementMetrics.js";
import { Table } from "../../management/ui/Table.jsx";

// Giữ bảng chi tiết để đọc chính xác số lượt và thể tích bên cạnh biểu đồ.
export function DonationBreakdownTable({ title, data }) {
  return (
    <section className="min-w-0 space-y-2">
      <h3 className="text-sm font-medium">{title}</h3>
      <Table
        rows={Object.entries(data ?? {})}
        rowKey={(row) => row[0]}
        columns={[
          { label: "Nhóm", render: (row) => LABELS[row[0]] ?? "Khác" },
          {
            label: "Lượt hiến",
            render: (row) => formatNumber(row[1]?.completedDonations),
          },
          {
            label: "Thể tích (mL)",
            render: (row) => formatNumber(row[1]?.collectedVolumeMl),
          },
        ]}
      />
    </section>
  );
}
