// Khối giao diện UserFilter: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import { inputClass } from "../../management/ui/formStyles.js";
import { getRoleLabel } from "../../../constants/roles.js";
import { LABELS } from "../../../utils/managementMetrics.js";
export function UserFilter({
  query,
  setQuery,
  role,
  setRole,
  status,
  setStatus,
  setPage,
}) {
  return (
    <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr]">
      <label className="text-xs font-medium">
        Tìm theo họ tên hoặc email
        <input
          className={`${inputClass} mt-1`}
          placeholder="Nhập tên hoặc email"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(0);
          }}
        />
      </label>
      <label className="text-xs font-medium">
        Vai trò
        <select
          className={`${inputClass} mt-1`}
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setPage(0);
          }}
        >
          <option value="">Tất cả</option>
          {["USER", "MEDICAL", "STAFF", "ADMIN"].map((x) => (
            <option key={x} value={x}>
              {getRoleLabel(x)}
            </option>
          ))}
        </select>
      </label>
      <label className="text-xs font-medium">
        Trạng thái
        <select
          className={`${inputClass} mt-1`}
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(0);
          }}
        >
          <option value="">Tất cả</option>
          {[
            "ACTIVE",
            "LOCKED",
            "PENDING_EMAIL",
            "PENDING_APPROVAL",
            "REJECTED",
          ].map((x) => (
            <option key={x} value={x}>
              {LABELS[x] ?? x}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
