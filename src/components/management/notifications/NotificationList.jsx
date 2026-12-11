// Khối giao diện NotificationList: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import { dateText } from "../../../utils/shared/managementRules.js";
import { Button } from "../ui/Button.jsx";
import { DataState } from "../ui/DataState.jsx";
import { Pager } from "../ui/Pager.jsx";
export function NotificationList({ page, setPage, busy, r, mark, rows }) {
  return (
    <DataState resource={r}>
      <div className="divide-y divide-[#E2E6EB] border-y border-[#E2E6EB] bg-white">
        {rows.length ? (
          rows.map((n) => (
            <article
              key={n.notificationId}
              className={`flex flex-wrap items-start justify-between gap-4 px-4 py-4 ${n.isRead ? "" : "bg-[#FFF8F8]"}`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  {!n.isRead && (
                    <span
                      className="size-2 shrink-0 rounded-full bg-[#B4232D]"
                      aria-label="Chưa đọc"
                    />
                  )}
                  <h2 className="font-medium">{n.title}</h2>
                </div>
                <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm leading-6 text-[#475569]">
                  {n.content}
                </p>
                <p className="mt-2 text-xs text-[#64748B]">
                  {dateText(n.createdAt)}
                </p>
              </div>
              {!n.isRead && (
                <Button disabled={busy} onClick={() => mark(n.notificationId)}>
                  Đánh dấu đã đọc
                </Button>
              )}
            </article>
          ))
        ) : (
          <p className="p-8 text-center text-sm text-[#64748B]">
            Không có thông báo trong trang này.
          </p>
        )}
      </div>
      <Pager page={page} onChange={setPage} hasNext={rows.length === 20} />
    </DataState>
  );
}
