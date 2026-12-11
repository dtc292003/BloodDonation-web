import { dateText } from "../../../utils/shared/managementRules.js";
import { DataState } from "../ui/DataState.jsx";
import { Pager } from "../ui/Pager.jsx";
import { Icon } from "../ManagementUI.jsx";

export function NotificationList({ page, setPage, busy, r, mark, rows }) {
  return (
    <DataState resource={r}>
      {rows.length ? (
        <div className="divide-y divide-slate-100">
          {rows.map((n) => (
            <article
              key={n.notificationId}
              className={n.isRead ? "bg-white" : "bg-[#FFF5F5]"}
            >
              <div className="flex items-start gap-3 px-4 py-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#FBEDEF] text-[#B4232D]">
                  <Icon name="notifications" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className={`wrap-break-word text-sm ${n.isRead ? "font-medium" : "font-semibold"}`}
                    >
                      {n.title}
                    </h3>
                    {!n.isRead && (
                      <span
                        className="mt-1.5 size-2 shrink-0 rounded-full bg-[#B4232D]"
                        aria-label="Chưa đọc"
                      />
                    )}
                  </div>
                  <p className="mt-1 whitespace-pre-wrap wrap-break-word text-xs leading-5 text-slate-600">
                    {n.content}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    {dateText(n.createdAt)}
                  </p>
                  {!n.isRead && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => mark(n.notificationId)}
                      className="mt-2 rounded px-1 py-1 text-xs font-medium text-[#B4232D] transition-colors enabled:hover:bg-red-100 focus-visible:outline-2 disabled:opacity-50 motion-reduce:transition-none"
                    >
                      Đánh dấu đã đọc
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid place-items-center gap-2 px-4 py-10 text-center text-slate-500">
          <Icon name="notifications_none" className="text-4xl text-slate-400" />
          <p className="text-sm">
            {page === 0
              ? "Chưa có thông báo."
              : "Không có thông báo trong trang này."}
          </p>
        </div>
      )}
      {(page > 0 || rows.length === 20) && (
        <div className="border-t border-slate-200 p-3">
          <Pager
            page={page}
            onChange={setPage}
            hasNext={rows.length === 20}
            loading={busy}
          />
        </div>
      )}
    </DataState>
  );
}
