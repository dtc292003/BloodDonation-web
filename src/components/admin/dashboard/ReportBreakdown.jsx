import { formatNumber } from "../../../utils/managementMetrics.js";
import { CountBars } from "./CountBars.jsx";
import { CountDonut } from "./CountDonut.jsx";
import { ChartPanel } from "./ChartPanel.jsx";
import { OperationalCounts } from "./OperationalCounts.jsx";
import { DonationBreakdownTable } from "./DonationBreakdownTable.jsx";

// Các nhóm số liệu sử dụng đúng trạng thái và khoảng thời gian do API trả về.
export function ReportBreakdown({ snapshot: a, period: p }) {
  return (
    <>
      <p className="text-sm text-slate-600">
        Hồ sơ người hiến hiện có:{" "}
        <strong className="text-slate-800">
          {formatNumber(a?.donorProfiles)}
        </strong>
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <CountBars
          title="Tình trạng tài khoản"
          counts={a?.accountsByStatus}
          description="Số liệu hiện tại"
        />
        <CountDonut
          title="Tình trạng hoạt động của đơn vị y tế"
          counts={a?.medicalUnitsByStatus}
        />
        <CountBars
          title="Xét duyệt đơn vị y tế"
          counts={a?.medicalUnitsByApproval}
          description="Số liệu hiện tại"
        />
        <CountBars title="Xét duyệt sự kiện" counts={p.eventsByApproval} />
        <CountBars title="Yêu cầu máu" counts={p.requestsByStatus} />
        <CountBars title="Kết nối người hiến" counts={p.matchesByStatus} />
      </div>
      <ChartPanel
        title="Kết quả hiến máu"
        description="Thể tích máu đã ghi nhận, không phải lượng máu tồn kho."
      >
        <div className="grid gap-5 xl:grid-cols-2">
          <DonationBreakdownTable
            title="Theo loại hiến"
            data={p.donationsByType}
          />
          <DonationBreakdownTable
            title="Theo nguồn hiến"
            data={p.donationsBySource}
          />
        </div>
      </ChartPanel>
      <OperationalCounts period={p} />
    </>
  );
}
