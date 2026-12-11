// Khối giao diện AdminAccountDropdown: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import { DataState } from "../ui/DataState.jsx";
import { inputClass } from "../ui/formStyles.js";
export function AdminAccountDropdown({
  userId,
  mayList,
  users,
  value,
  setValue,
  setTarget,
}) {
  return (
    mayList && (
      <DataState resource={users}>
        <label className="block max-w-xl text-sm">
          Chọn quản trị viên
          <select
            className={`${inputClass} mt-1`}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setTarget(null);
            }}
          >
            <option value="">Chọn tài khoản</option>
            {(users.data ?? [])
              .filter(
                (u) =>
                  u.roleName === "ADMIN" && String(u.userId) !== String(userId),
              )
              .map((u) => (
                <option key={u.userId} value={u.userId}>
                  {u.fullName || u.email} ·{u.email} (#
                  {u.userId})
                </option>
              ))}
          </select>
        </label>
      </DataState>
    )
  );
}
