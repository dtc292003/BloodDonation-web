// Khối giao diện UnitReviewPanel: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import { unitActions, dateText } from "../../../utils/adminRules.js";
import { Button } from "../../management/ui/Button.jsx";
import { DataState } from "../../management/ui/DataState.jsx";
import { UnitDocuments } from "./UnitDocuments.jsx";
import { Status } from "../../management/ui/Status.jsx";
import { Details } from "../../management/ui/Details.jsx";
import { ConfirmAction } from "../../management/ui/ConfirmAction.jsx";
import { decisions } from "../../../constants/admin/medicalUnits.js";
export function UnitReviewPanel({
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
    <DataState resource={r}>
      {u && (
        <>
          <h2 className="text-lg font-semibold">{u.medicalUnitName}</h2>
          <Details
            fields={[
              ["Loại đơn vị", u.medicalUnitType],
              ["Số giấy phép", u.licenseNumber],
              ["Đại diện", u.representativeName],
              ["Điện thoại đại diện", u.representativePhone],
              ["Điện thoại đơn vị", u.unitPhone],
              ["Email", u.email],
              ["Địa chỉ", u.unitAddress],
              ["Mô tả", u.description],
              ["Phê duyệt", <Status value={u.approvalStatus} />],
              ["Hoạt động", <Status value={u.medicalUnitStatus} />],
              ["Tài khoản", <Status value={u.userStatus} />],
              ["Ngày xét duyệt", dateText(u.reviewedAt)],
              ["Lý do gần nhất", u.reviewReason],
            ]}
          />
          <h3 className="font-semibold">Giấy tờ xác minh</h3>
          <UnitDocuments resource={d} busy={busy} download={download} />
          {error && (
            <p role="alert" className="text-sm text-[#B4232D]">
              {error}
            </p>
          )}
          {notice && (
            <p role="status" className="text-sm text-emerald-700">
              {notice}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {unitActions(u).map((x) => (
              <Button
                key={x}
                primary={x === "APPROVE"}
                danger={["REJECT", "SUSPEND"].includes(x)}
                disabled={
                  x === "APPROVE" &&
                  (d.loading || Boolean(d.error) || !d.data?.length)
                }
                onClick={() => setAction(x)}
              >
                {decisions[x]}
              </Button>
            ))}
          </div>
          {action && (
            <ConfirmAction
              title={decisions[action]}
              description={`Xác nhận ${decisions[action].toLowerCase()} đơn vị ${u.medicalUnitName}.`}
              needsReason
              onClose={() => setAction(null)}
              onSubmit={submitDecision}
            />
          )}
        </>
      )}
    </DataState>
  );
}
