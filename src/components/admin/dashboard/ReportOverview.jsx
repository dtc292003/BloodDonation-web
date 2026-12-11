import { Link } from "react-router";
import { sumCounts } from "../../../utils/managementMetrics.js";
import { DataState } from "../../management/ui/DataState.jsx";
import { Metrics } from "./Metrics.jsx";
import { ReportBreakdown } from "./ReportBreakdown.jsx";
import { ReportPeriodFilter } from "./ReportPeriodFilter.jsx";
import { CountDonut } from "./CountDonut.jsx";
import { CountBars } from "./CountBars.jsx";
import { DonationActivityChart } from "./DonationActivityChart.jsx";

// Ưu tiên biểu đồ; hiện trạng và hoạt động theo kỳ luôn ghi rõ nguồn số liệu.
export function ReportOverview({
  detailed,
  mayReport,
  draft,
  setDraft,
  validation,
  r,
  a,
  p,
  apply,
}) {
  if (!mayReport)
    return (
      <p className="text-sm text-slate-500">
        Bạn chưa được cấp quyền xem thống kê toàn hệ thống.
      </p>
    );
  return (
    <>
      <ReportPeriodFilter
        draft={draft}
        setDraft={setDraft}
        validation={validation}
        apply={apply}
      />
      <DataState resource={r}>
        {p && (
          <>
            <Metrics
              items={[
                ["Tài khoản", sumCounts(a?.accountsByRole), "Hiện tại"],
                [
                  "Đơn vị y tế",
                  sumCounts(a?.medicalUnitsByApproval),
                  "Hiện tại",
                ],
                [
                  "Đăng ký hiến máu",
                  sumCounts(p.registrationsByStatus),
                  "Trong khoảng đã chọn",
                ],
                [
                  "Lượt hiến hoàn thành",
                  p.completedDonations,
                  "Trong khoảng đã chọn",
                ],
              ]}
            />
            <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              <DonationActivityChart days={p.dailyDonations} />
              <CountDonut
                title="Tài khoản theo nhóm"
                counts={a?.accountsByRole}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <CountBars
                title="Tình trạng đăng ký hiến máu"
                counts={p.registrationsByStatus}
              />
              <CountBars title="Tình trạng sự kiện" counts={p.eventsByStatus} />
            </div>
            {detailed ? (
              <ReportBreakdown snapshot={a} period={p} />
            ) : (
              <Link
                to="/admin/reports"
                className="inline-flex text-sm font-medium text-[#B4232D] hover:underline"
              >
                Xem thống kê chi tiết
              </Link>
            )}
          </>
        )}
      </DataState>
    </>
  );
}
