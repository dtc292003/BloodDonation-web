// Bố cục thông báo: ghép các thành phần, nhận dữ liệu từ hook.
import { Button } from "../ui/Button.jsx";
import { Heading } from "../ui/Heading.jsx";
import { DataState } from "../ui/DataState.jsx";
import { NotificationList } from "./NotificationList.jsx";
export function AdminNotificationsView({
  page,
  setPage,
  busy,
  error,
  r,
  unread,
  refresh,
  mark,
  rows,
}) {
  return (
    <section className="space-y-5">
      <Heading
        title="Thông báo"
        description="Thông báo nghiệp vụ dành cho tài khoản đang đăng nhập."
      >
        <div className="flex flex-wrap gap-2">
          <Button onClick={refresh} disabled={busy}>
            Làm mới
          </Button>
          <Button
            primary
            onClick={() => mark(null)}
            disabled={busy || unread.data?.count === 0}
          >
            Đánh dấu tất cả đã đọc
          </Button>
        </div>
      </Heading>
      <DataState resource={unread}>
        <p className="text-sm text-[#64748B]">
          Chưa đọc: {unread.data?.count ?? "—"}
        </p>
      </DataState>
      {error && (
        <p role="alert" className="text-sm text-[#B4232D]">
          {error}
        </p>
      )}
      <NotificationList
        page={page}
        setPage={setPage}
        busy={busy}
        r={r}
        mark={mark}
        rows={rows}
      />
    </section>
  );
}
