// Bố cục đơn vị y tế: ghép các thành phần, nhận dữ liệu từ hook.
import { UnitReviewPanel } from "./UnitReviewPanel.jsx";
export function UnitDetailView({
  r,
  d,
  action,
  setAction,
  error,
  busy,
  notice,
  u,
  download,
  submitDecision,
}) {
  return (
    <div className="space-y-5 border-t border-[#E2E6EB] pt-5">
      <UnitReviewPanel
        r={r}
        d={d}
        action={action}
        setAction={setAction}
        error={error}
        busy={busy}
        notice={notice}
        u={u}
        download={download}
        submitDecision={submitDecision}
      />
    </div>
  );
}
