// Bố cục sự kiện: ghép các thành phần, nhận dữ liệu từ hook.
import { SearchField } from "../../management/ui/SearchField.jsx";
import { Button } from "../../management/ui/Button.jsx";
import { Heading } from "../../management/ui/Heading.jsx";
import { ConfirmAction } from "../../management/ui/ConfirmAction.jsx";
import { PendingEventsList } from "./PendingEventsList.jsx";
import { EventDetailModal } from "./EventDetailModal.jsx";
export function AdminEventsView({
  r,
  rows,
  query,
  setQuery,
  setSelected,
  action,
  setAction,
  notice,
  event,
  submitDecision,
}) {
  return (
    <section className="space-y-5">
      <Heading
        title="Xét duyệt sự kiện"
        description="Kiểm tra các sự kiện đang chờ phê duyệt trước khi mở đăng ký hiến máu."
      >
        <Button onClick={r.retry}>Làm mới</Button>
      </Heading>
      {notice && (
        <p role="status" className="text-sm text-emerald-700">
          {notice}
        </p>
      )}
      <SearchField
        value={query}
        onChange={setQuery}
        label="Tìm theo tên sự kiện"
      />
      <PendingEventsList r={r} rows={rows} setSelected={setSelected} />
      <EventDetailModal
        setSelected={setSelected}
        action={action}
        setAction={setAction}
        event={event}
      />
      {event && action && (
        <ConfirmAction
          title={action === "APPROVE" ? "Phê duyệt sự kiện" : "Từ chối sự kiện"}
          description={`Xác nhận đối với sự kiện ${event.eventName}.`}
          needsReason={action === "REJECT"}
          onClose={() => setAction(null)}
          onSubmit={submitDecision}
        />
      )}
    </section>
  );
}
