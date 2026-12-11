import { Link } from "react-router";
import { donationEventApi } from "../../api/shared/donationEventApi.js";
import { eventTimeSlotApi } from "../../api/shared/eventTimeSlotApi.js";
import {
  array,
  dateTime,
  label,
  number,
} from "../../utils/medical/medicalView.js";
import {
  Button,
  PageTitle,
  Panel,
  Resource,
  Status,
  DataTable,
  ConfirmAction,
  Icon,
} from "./MedicalUI.jsx";
import { EventForm, SlotForm } from "./EventForms.jsx";
export default function MedicalEventDetailView({
  id,
  resource,
  slots,
  locations,
  modal,
  setModal,
  notice,
  tab,
  setTab,
  close,
  saved,
}) {
  return (
    <div>
      <Link
        to="/medical/events"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-600"
      >
        <Icon name="arrow_back" /> Danh sách sự kiện
      </Link>
      {notice && (
        <p role="status" className="mb-4 text-sm text-emerald-700">
          {notice}
        </p>
      )}
      <Resource resource={resource}>
        {(event) => {
          const mutable = ["DRAFT", "OPEN"].includes(event.eventStatus);
          return (
            <>
              <PageTitle
                title={event.eventName}
                subtitle={`${label(event.donationType)} · ${dateTime(event.startDateTime)}`}
                actions={
                  <>
                    {mutable && (
                      <>
                        <Button
                          onClick={() =>
                            setModal({
                              kind: "edit",
                            })
                          }
                        >
                          Chỉnh sửa
                        </Button>
                        <Button
                          onClick={() =>
                            setModal({
                              kind: "cancel",
                            })
                          }
                        >
                          Hủy sự kiện
                        </Button>
                      </>
                    )}
                    <Button
                      onClick={() => {
                        resource.retry();
                        slots.retry();
                      }}
                    >
                      Làm mới
                    </Button>
                  </>
                }
              />
              <div className="mb-4 flex gap-2">
                <Status value={event.approvalStatus} />
                <Status value={event.eventStatus} />
              </div>
              <div className="mb-4 flex gap-4 border-b border-slate-200">
                {[
                  ["overview", "Tổng quan"],
                  ["slots", "Địa điểm và khung giờ"],
                ].map(([key, name]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={`border-b-2 px-2 py-3 text-sm font-medium ${tab === key ? "border-[#B4232D] text-[#B4232D]" : "border-transparent text-slate-500"}`}
                  >
                    {name}
                  </button>
                ))}
              </div>
              {tab === "overview" ? (
                <Panel title="Thông tin sự kiện">
                  <dl className="grid gap-4 text-sm sm:grid-cols-2">
                    {[
                      ["Bắt đầu", dateTime(event.startDateTime)],
                      ["Kết thúc", dateTime(event.endDateTime)],
                      ["Hạn đăng ký", dateTime(event.registrationDeadline)],
                      ["Sức chứa", number(event.totalCapacity)],
                      ["Thời điểm xét duyệt", dateTime(event.reviewedAt)],
                      ["Lý do xét duyệt", event.reviewReason || "—"],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-slate-500">{k}</dt>
                        <dd className="mt-1 font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 whitespace-pre-wrap text-sm">
                    {event.description || "Chưa có mô tả."}
                  </p>
                </Panel>
              ) : (
                <div className="space-y-4">
                  {mutable && (
                    <Button
                      primary
                      disabled={locations.loading || !!locations.error}
                      onClick={() =>
                        setModal({
                          kind: "slot",
                        })
                      }
                    >
                      <Icon name="add" /> Thêm khung giờ
                    </Button>
                  )}
                  {locations.error && (
                    <p className="text-sm text-red-700">
                      {locations.error}{" "}
                      <Button onClick={locations.retry}>
                        Tải địa điểm lại
                      </Button>
                    </p>
                  )}
                  <Resource resource={slots}>
                    {(rows) => (
                      <DataTable
                        rows={rows}
                        rowKey="slotId"
                        searchFields={["locationName", "locationAddress"]}
                        filterKey="slotStatus"
                        filters={["OPEN", "CLOSED"]}
                        columns={[
                          {
                            key: "locationName",
                            title: "Địa điểm",
                            render: (r) => (
                              <div>
                                <strong>{r.locationName}</strong>
                                <p className="text-xs text-slate-500">
                                  {r.locationAddress}
                                </p>
                              </div>
                            ),
                          },
                          {
                            key: "startAt",
                            title: "Bắt đầu",
                            render: (r) => dateTime(r.startAt),
                          },
                          {
                            key: "endAt",
                            title: "Kết thúc",
                            render: (r) => dateTime(r.endAt),
                          },
                          {
                            key: "capacity",
                            title: "Sức chứa",
                          },
                          {
                            key: "slotStatus",
                            title: "Trạng thái",
                            render: (r) => <Status value={r.slotStatus} />,
                          },
                          {
                            key: "action",
                            title: "Thao tác",
                            render: (r) =>
                              mutable ? (
                                <div className="flex flex-wrap gap-2">
                                  <Button
                                    disabled={
                                      locations.loading || !!locations.error
                                    }
                                    onClick={() =>
                                      setModal({
                                        kind: "slot",
                                        slot: r,
                                      })
                                    }
                                  >
                                    Sửa
                                  </Button>
                                  <Button
                                    onClick={() =>
                                      setModal({
                                        kind: "toggle",
                                        slot: r,
                                      })
                                    }
                                  >
                                    {r.slotStatus === "OPEN" ? "Đóng" : "Mở"}
                                  </Button>
                                </div>
                              ) : null,
                          },
                        ]}
                      />
                    )}
                  </Resource>
                </div>
              )}
              {modal?.kind === "edit" && (
                <EventForm event={event} onClose={close} onSaved={saved} />
              )}{" "}
              {modal?.kind === "cancel" && (
                <ConfirmAction
                  title="Hủy sự kiện"
                  description="Xác nhận hủy sự kiện này? Backend sẽ kiểm tra các ràng buộc liên quan."
                  onClose={close}
                  onSave={async () => {
                    await donationEventApi.cancelEvent(id);
                    saved();
                  }}
                />
              )}
              {modal?.kind === "slot" && (
                <SlotForm
                  event={event}
                  eventId={id}
                  slot={modal.slot}
                  locations={array(locations.data)}
                  onClose={close}
                  onSaved={saved}
                />
              )}{" "}
              {modal?.kind === "toggle" && (
                <ConfirmAction
                  title={
                    modal.slot.slotStatus === "OPEN"
                      ? "Đóng khung giờ"
                      : "Mở khung giờ"
                  }
                  description="Xác nhận thay đổi trạng thái khung giờ."
                  onClose={close}
                  onSave={async () => {
                    await eventTimeSlotApi.setSlotOpen(
                      modal.slot.slotId,
                      modal.slot.slotStatus !== "OPEN",
                    );
                    saved();
                  }}
                />
              )}
            </>
          );
        }}
      </Resource>
    </div>
  );
}
