import { inputClass as fieldClass } from "../../components/management/ui/formStyles.js";
import { useCallback } from "react";
import { Link } from "react-router";
import { bloodRequestApi } from "../../api/shared/bloodRequestApi.js";
import { matchApi } from "../../api/shared/matchApi.js";
import useManagementResource from "../../hooks/useManagementResource.js";
import {
  array,
  dateTime,
  label,
  canRespond,
  canCancelMatch,
} from "../../utils/medical/medicalView.js";
import {
  Button,
  PageTitle,
  Panel,
  Resource,
  Status,
  ModalForm,
  ConfirmAction,
  Field,
  Icon,
} from "./MedicalUI.jsx";
function CandidateList({ requestId, onInvite }) {
  const load = useCallback(
    (signal) => bloodRequestApi.candidates(requestId, signal).then(array),
    [requestId],
  );
  const resource = useManagementResource(
    `medical:candidates:${requestId}`,
    load,
  );
  return (
    <Resource resource={resource}>
      {(rows) => (
        <Panel title="Người hiến phù hợp">
          <p className="mb-4 text-xs text-slate-500">
            Kết quả lọc của hệ thống, không thay cho khám sàng lọc. Chỉ hiển thị
            thông tin Backend cho phép.
          </p>
          {!rows.length ? (
            <p className="py-6 text-center text-sm text-slate-500">
              Chưa có ứng viên phù hợp.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {rows.map((r) => (
                <div
                  className="flex flex-wrap items-center justify-between gap-3 py-4"
                  key={r.donorProfileId}
                >
                  <div>
                    <p className="font-semibold text-[#B4232D]">
                      {r.bloodTypeName}
                    </p>
                    <p className="text-xs text-slate-500">
                      Hồ sơ #{r.donorProfileId} · {label(r.bloodTypeSource)}
                    </p>
                  </div>
                  <Button primary onClick={() => onInvite(r)}>
                    Gửi lời mời
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Panel>
      )}
    </Resource>
  );
}
export default function BloodRequestDetailView({
  id,
  resource,
  matches,
  tab,
  setTab,
  modal,
  setModal,
  version,
  setVersion,
  notice,
  close,
  saved,
}) {
  return (
    <div>
      <Link
        to="/medical/blood-requests"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-600"
      >
        <Icon name="arrow_back" /> Danh sách yêu cầu
      </Link>
      {notice && (
        <p role="status" className="mb-4 text-sm text-emerald-700">
          {notice}
        </p>
      )}
      <Resource resource={resource}>
        {(r) => (
          <>
            <PageTitle
              title={`Yêu cầu nhóm máu ${r.requestedBloodType}`}
              subtitle={r.medicalUnitName || "Đơn vị của bạn"}
              actions={
                <>
                  <Button
                    onClick={() => {
                      resource.retry();
                      matches.retry();
                      setVersion((v) => v + 1);
                    }}
                  >
                    Làm mới
                  </Button>
                  {r.requestStatus === "OPEN" && (
                    <Button
                      onClick={() =>
                        setModal({
                          kind: "close",
                        })
                      }
                    >
                      Đóng yêu cầu
                    </Button>
                  )}
                </>
              }
            />
            <div className="mb-4 flex gap-2">
              <Status value={r.priorityLevel} />
              <Status value={r.requestStatus} />
            </div>
            <div className="mb-4 flex flex-wrap gap-4 border-b border-slate-200">
              {[
                ["overview", "Thông tin yêu cầu"],
                ["candidates", "Người hiến phù hợp"],
                ["matches", "Danh sách kết nối"],
              ].map(([k, n]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setTab(k)}
                  className={`border-b-2 px-2 py-3 text-sm font-medium ${tab === k ? "border-[#B4232D] text-[#B4232D]" : "border-transparent text-slate-500"}`}
                >
                  {n}
                </button>
              ))}
            </div>
            {tab === "overview" && (
              <Panel title="Thông tin yêu cầu">
                <dl className="grid gap-4 text-sm sm:grid-cols-2">
                  {[
                    ["Loại hiến", label(r.donationType)],
                    ["Thời hạn", dateTime(r.neededTime)],
                    ["Số người cần", r.requiredDonors],
                    ["Đã chấp nhận", r.acceptedDonors],
                    ["Đã hiến thành công", r.completedDonors],
                    ["Tên liên hệ", r.contactName],
                    ["Điện thoại", r.contactPhone],
                    ["Địa chỉ đơn vị", r.unitAddress],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-slate-500">{k}</dt>
                      <dd className="mt-1 font-medium">{v ?? "—"}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 whitespace-pre-wrap text-sm">{r.reason}</p>
              </Panel>
            )}
            {tab === "candidates" &&
              (r.requestStatus === "OPEN" ? (
                <CandidateList
                  key={version}
                  requestId={id}
                  onInvite={(row) =>
                    setModal({
                      kind: "invite",
                      row,
                    })
                  }
                />
              ) : (
                <Panel>Yêu cầu không còn mở.</Panel>
              ))}
            {tab === "matches" && (
              <Resource resource={matches}>
                {(rows) => (
                  <Panel title="Danh sách kết nối">
                    {!rows.length ? (
                      <p className="py-6 text-center text-sm text-slate-500">
                        Chưa có kết nối.
                      </p>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {rows.map((m) => (
                          <div
                            className="flex flex-wrap items-center justify-between gap-3 py-4"
                            key={m.matchId}
                          >
                            <div className="space-y-1">
                              <p className="font-medium">
                                Hồ sơ người hiến #{m.donorProfileId}
                              </p>
                              <p className="text-xs text-slate-500">
                                {label(m.matchType)} · {dateTime(m.matchDate)}
                              </p>
                              <Status value={m.matchStatus} />
                              {m.closeReason && (
                                <p className="text-xs text-slate-500">
                                  {m.closeReason}
                                </p>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {r.requestStatus === "OPEN" && canRespond(m) && (
                                <>
                                  <Button
                                    primary
                                    disabled={r.requestStatus !== "OPEN"}
                                    onClick={() =>
                                      setModal({
                                        kind: "accept",
                                        row: m,
                                      })
                                    }
                                  >
                                    Chấp nhận
                                  </Button>
                                  <Button
                                    onClick={() =>
                                      setModal({
                                        kind: "reject",
                                        row: m,
                                      })
                                    }
                                  >
                                    Từ chối
                                  </Button>
                                </>
                              )}
                              {r.requestStatus === "OPEN" &&
                                canCancelMatch(m) && (
                                  <Button
                                    onClick={() =>
                                      setModal({
                                        kind: "cancel",
                                        row: m,
                                      })
                                    }
                                  >
                                    Hủy kết nối
                                  </Button>
                                )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </Panel>
                )}
              </Resource>
            )}
            {modal?.kind === "invite" && (
              <ModalForm
                title="Gửi lời mời hiến máu"
                onClose={close}
                onSave={async (fd) => {
                  await matchApi.inviteDonor(id, {
                    donorProfileId: modal.row.donorProfileId,
                    notes: String(fd.get("notes")).trim(),
                  });
                  saved();
                }}
              >
                <p className="text-sm">
                  Nhóm máu: {modal.row.bloodTypeName} · Hồ sơ #
                  {modal.row.donorProfileId}
                </p>
                <Field label="Lời nhắn (không bắt buộc)">
                  <textarea
                    name="notes"
                    className={fieldClass}
                    rows={3}
                    maxLength={2000}
                  />
                </Field>
              </ModalForm>
            )}
            {modal &&
              ["close", "accept", "reject", "cancel"].includes(modal.kind) && (
                <ConfirmAction
                  title={
                    {
                      close: "Đóng yêu cầu",
                      accept: "Chấp nhận ứng tuyển",
                      reject: "Từ chối ứng tuyển",
                      cancel: "Hủy kết nối",
                    }[modal.kind]
                  }
                  description="Xác nhận thao tác? Hệ thống kiểm tra lại trạng thái và điều kiện nghiệp vụ."
                  reason={modal.kind !== "accept"}
                  onClose={close}
                  onSave={async (reason) => {
                    if (modal.kind === "close")
                      await bloodRequestApi.closeRequest(id, reason);
                    else if (modal.kind === "cancel")
                      await matchApi.cancelMatch(modal.row.matchId, reason);
                    else
                      await matchApi.respondMatch(modal.row.matchId, {
                        accept: modal.kind === "accept",
                        reason,
                      });
                    saved();
                  }}
                />
              )}
          </>
        )}
      </Resource>
    </div>
  );
}
