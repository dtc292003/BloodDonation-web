// Phân biệt loading, lỗi và dữ liệu; không biến lỗi API thành danh sách rỗng.
import { Button } from "./Button.jsx";
export function DataState({ resource, children }) {
  if (resource.loading) {
    return (
      <div
        role="status"
        className="space-y-3 rounded-md border border-[#E2E6EB] bg-white p-4 text-sm text-[#64748B]"
      >
        <p>Đang tải dữ liệu…</p>
        <div
          aria-hidden="true"
          className="h-2 w-2/3 animate-pulse rounded bg-slate-200 motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="h-2 w-1/2 animate-pulse rounded bg-slate-100 motion-reduce:animate-none"
        />
      </div>
    );
  }
  if (resource.error) {
    return (
      <div
        role="alert"
        className="space-y-3 border-l-2 border-[#B4232D] bg-white p-4 text-sm"
      >
        <p className="text-[#B4232D]">{resource.error}</p>
        <Button onClick={resource.retry}>Thử lại</Button>
      </div>
    );
  }
  return children;
}
