// Thành phần UI dùng chung, không chứa nghiệp vụ riêng của màn hình.
import { Button } from "./Button.jsx";
export function Pager({ page, onChange, hasNext, loading = false }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#64748B]">
      <span>
        Trang
        {page + 1}
      </span>
      <div className="flex gap-2">
        <Button
          disabled={loading || page === 0}
          onClick={() => onChange(page - 1)}
        >
          Trước
        </Button>
        <Button
          disabled={loading || !hasNext}
          onClick={() => onChange(page + 1)}
        >
          Tiếp
        </Button>
      </div>
    </div>
  );
}
