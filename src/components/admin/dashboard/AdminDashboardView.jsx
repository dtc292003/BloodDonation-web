// Bố cục báo cáo: ghép các thành phần, nhận dữ liệu từ hook.
import { Button } from "../../management/ui/Button.jsx";
import { Heading } from "../../management/ui/Heading.jsx";
import { PendingReviewSection } from "./PendingReviewSection.jsx";
import { ReportOverview } from "./ReportOverview.jsx";
export function AdminDashboardView({
  detailed,
  permissions,
  fullName,
  mayReport,
  draft,
  setDraft,
  validation,
  r,
  a,
  p,
  apply,
}) {
  return (
    <section className="space-y-6">
      <Heading
        title={detailed ? "Thống kê hoạt động" : "Tổng quan hệ thống"}
        description={
          detailed
            ? "Theo dõi hoạt động hiến máu và tình trạng hệ thống."
            : `Xin chào ${fullName || "quản trị viên"}. Theo dõi công việc và hoạt động trên toàn hệ thống.`
        }
      >
        {mayReport && <Button onClick={r.retry}>Làm mới</Button>}
      </Heading>
      <ReportOverview
        detailed={detailed}
        mayReport={mayReport}
        draft={draft}
        setDraft={setDraft}
        validation={validation}
        r={r}
        a={a}
        p={p}
        apply={apply}
      />
      <PendingReviewSection detailed={detailed} permissions={permissions} />
    </section>
  );
}
