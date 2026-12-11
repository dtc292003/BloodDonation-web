import Button from "./Button";
export default function Toast({ message, tone = "info", onDismiss }) {
  if (!message) return null;
  return <div role={tone === "error" ? "alert" : "status"} className="fixed bottom-4 right-4 z-50 flex w-[calc(100%_-_2rem)] max-w-sm items-center justify-between gap-3 rounded-xl border border-[var(--bd-line,#E2E6EB)] bg-white p-3 text-sm text-[var(--bd-ink,#263445)] shadow-lg"><p className={`min-w-0 break-words ${tone === "error" ? "text-[var(--bd-primary,#B4232D)]" : ""}`}>{message}</p>{onDismiss && <Button variant="outline" onClick={onDismiss}>Đóng</Button>}</div>;
}
