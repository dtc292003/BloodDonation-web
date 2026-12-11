import { roleNavigation } from "../../constants/managementNavigation.js";
import { getRolePath } from "../../constants/roles.js";

import { Icon } from "./ManagementUI";
import { WorkspaceBrand } from "./WorkspaceBrand.jsx";
import { WorkspaceNavItem } from "./WorkspaceNavItem.jsx";

/**
 * Thanh điều hướng dùng chung cho ADMIN, MEDICAL và STAFF.
 * Chỉ hiển thị các chức năng mà tài khoản được phép sử dụng.
 */
export default function ManagementSidebar({
  role,
  permissions,
  collapsed,
  onNavigate,
  onCollapse,
}) {
  const base = getRolePath(role);
  const items = roleNavigation(role, permissions);

  // Phân nhóm chức năng theo công việc.
  const sections =
    role === "ADMIN"
      ? [
          [
            "Quản lý hệ thống",
            items.filter((item) =>
              ["", "/users", "/medical-units", "/events"].includes(item.path),
            ),
          ],
          [
            "Nội dung và vận hành",
            items.filter((item) =>
              ["/contents", "/permissions", "/reports"].includes(item.path),
            ),
          ],
        ]
      : [["Công việc", items]];

  return (
    <div
      className="
        flex h-full flex-col
        border-r border-slate-200
        bg-white text-slate-700
      "
    >
      {/* Logo thương hiệu */}
      <WorkspaceBrand
        base={base}
        collapsed={collapsed}
        onNavigate={onNavigate}
      />

      {/* Danh sách chức năng */}
      <nav aria-label="Điều hướng" className="flex-1 overflow-y-auto px-3 py-5">
        {sections
          .filter(([, group]) => group.length)
          .map(([label, group]) => (
            <section key={label} className="mb-6">
              {!collapsed && (
                <h2
                  className="
                    mb-2 px-3 text-xs
                    font-medium text-slate-500
                  "
                >
                  {label}
                </h2>
              )}

              <div className="space-y-1">
                {group.map((item) => (
                  <WorkspaceNavItem
                    key={item.label}
                    item={item}
                    base={base}
                    collapsed={collapsed}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            </section>
          ))}
      </nav>

      {/* Nút thu gọn thanh điều hướng */}
      <button
        type="button"
        onClick={onCollapse}
        aria-label={collapsed ? "Mở rộng menu" : "Thu gọn menu"}
        className="
          hidden min-h-12 items-center
          justify-center gap-2
          border-t border-slate-200
          px-3 text-sm text-slate-500
          transition-colors duration-200 motion-reduce:transition-none
          hover:bg-slate-50
          hover:text-slate-800
          lg:flex
        "
      >
        <Icon
          name={
            collapsed
              ? "keyboard_double_arrow_right"
              : "keyboard_double_arrow_left"
          }
        />

        {!collapsed && "Thu gọn menu"}
      </button>
    </div>
  );
}
