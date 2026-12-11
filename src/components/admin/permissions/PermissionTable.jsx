import { canChangePermission } from "../../../utils/adminRules.js";
import { permissionCopy } from "../../../constants/admin/permissionCopy.js";

// Checkbox chỉnh sửa tạm; chỉ gửi request khi chọn Lưu thay đổi.
export function PermissionTable({
  target,
  catalog,
  userId,
  permissions,
  granted,
  draft,
  busy,
  change,
}) {
  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {catalog
        .filter(
          (item) =>
            item.allowedRole === "ADMIN" &&
            Object.hasOwn(permissionCopy, item.permissionCode),
        )
        .map((item) => {
          const code = item.permissionCode;
          const [label, description] = permissionCopy[code];
          const editable = canChangePermission(
            userId,
            target.userId,
            permissions,
            code,
          );
          return (
            <label key={code} className="flex items-start gap-3 py-3 text-sm">
              <input
                type="checkbox"
                className="mt-1 size-4 accent-[#B4232D]"
                checked={draft[code] ?? granted.has(code)}
                disabled={busy || !editable}
                onChange={(event) => change(code, event.target.checked)}
              />
              <span className="flex-1">
                <span className="block font-medium">{label}</span>
                <span className="mt-1 block text-xs leading-5 text-slate-500">
                  {description}
                </span>
              </span>
            </label>
          );
        })}
    </div>
  );
}
