// Phân biệt loading, lỗi và dữ liệu; không biến lỗi API thành danh sách rỗng.
import { Button } from "./Button.jsx";
export function DataState({ resource, children }) {
  if (resource.loading) {
    return (
      <p
        role="status"
        className="border-y border-[#E2E6EB] bg-white p-6 text-sm text-[#64748B]"
      >
        Đang tải dữ liệu…
      </p>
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
