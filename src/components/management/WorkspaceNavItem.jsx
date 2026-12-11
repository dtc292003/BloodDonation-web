import { NavLink } from "react-router";

import { Icon } from "./ManagementUI";

/**
 * Hiển thị một chức năng trong thanh điều hướng.
 * Hỗ trợ trạng thái thu gọn và chức năng chưa triển khai.
 */
export function WorkspaceNavItem({ item, base, collapsed, onNavigate }) {
  // Định dạng chung cho các mục menu.
  const common = `
    relative flex min-h-11
    items-center rounded-sm
    text-[13px] font-medium
    transition-colors duration-200 motion-reduce:transition-none
    focus-visible:outline-2
    focus-visible:outline-[#B4232D]
    ${collapsed ? "justify-center px-0" : "gap-3 px-3"}
  `;

  const content = (
    <>
      <Icon name={item.icon} className="shrink-0 text-[20px]" />

      {!collapsed && <span className="leading-5">{item.label}</span>}
    </>
  );

  // Không điều hướng đến những chức năng chưa triển khai.
  if (item.path === null) {
    return (
      <div
        aria-disabled="true"
        title={`${item.label} – Chưa triển khai`}
        className={`
          ${common}
          cursor-not-allowed text-slate-400
        `}
      >
        {content}
      </div>
    );
  }

  return (
    <NavLink
      end={item.path === ""}
      to={`${base}${item.path}`}
      title={item.label}
      aria-label={item.label}
      onClick={onNavigate}
      className={({ isActive }) =>
        `
          ${common}
          ${
            isActive
              ? `
                bg-[#F3F4F6]
                font-semibold text-[#B4232D]
                before:absolute
                before:inset-y-2
                before:left-0
                before:w-0.5
                before:rounded-full
                before:bg-[#B4232D]
              `
              : `
                text-slate-600
                hover:bg-slate-50
                hover:text-slate-900
              `
          }
        `
      }
    >
      {content}
    </NavLink>
  );
}
