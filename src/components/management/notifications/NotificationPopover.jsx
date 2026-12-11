import usePopover from "../../../hooks/management/usePopover.js";
import { useNotifications } from "../../../hooks/management/useNotifications.js";
import { Icon } from "../ManagementUI.jsx";
import { NotificationList } from "./NotificationList.jsx";
import { Button } from "../ui/Button.jsx";

export default function NotificationPopover() {
  const { id, triggerRef, panelRef, open, close } = usePopover({
    width: 416,
    drawer: true,
  });
  const model = useNotifications(open);
  const count = model.unread.data?.count;
  const knownCount = Number.isInteger(count) && count >= 0;
  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        popoverTarget={id}
        aria-controls={id}
        aria-expanded={open}
        aria-label={knownCount ? `Thông báo, ${count} chưa đọc` : "Thông báo"}
        title="Thông báo"
        onClick={() => {
          if (!open) model.prepareOpen();
        }}
        className={`relative grid size-10 shrink-0 place-items-center rounded-lg text-slate-600 transition-[background-color,transform] duration-150 hover:bg-slate-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#B4232D] motion-reduce:transition-none motion-reduce:active:scale-100 ${open ? "bg-slate-100" : ""}`}
      >
        <Icon name="notifications" className="text-2xl" />
        {knownCount && count > 0 && (
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 min-w-5 rounded-full bg-[#B4232D] px-1 text-center text-[10px] font-semibold leading-5 text-white ring-2 ring-white"
          >
            {count > 99 ? "99+" : count}
          </span>
        )}
      </button>
      <section
        id={id}
        ref={panelRef}
        popover="auto"
        aria-label="Thông báo"
        className="management-popover fixed inset-auto m-0 overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white p-0 text-slate-800 shadow-xl"
      >
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold">Thông báo</h2>
            <button
              type="button"
              aria-label="Đóng thông báo"
              onClick={close}
              className="grid size-9 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 focus-visible:outline-2 motion-reduce:transition-none"
            >
              <Icon name="close" />
            </button>
          </div>
          <p className="text-xs text-slate-500" role="status">
            {knownCount
              ? `${count} thông báo chưa đọc`
              : model.unread.loading
                ? "Đang tải số thông báo…"
                : "Chưa tải được số thông báo"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={model.refresh} disabled={model.busy}>
              <Icon name="refresh" /> Làm mới
            </Button>
            <Button
              primary
              onClick={() => model.mark(null)}
              disabled={model.busy || !knownCount || count === 0}
            >
              Đọc tất cả
            </Button>
          </div>
          {model.error && (
            <p role="alert" className="mt-2 text-xs text-[#B4232D]">
              {model.error}
            </p>
          )}
        </header>
        {open && <NotificationList {...model} />}
      </section>
    </>
  );
}
