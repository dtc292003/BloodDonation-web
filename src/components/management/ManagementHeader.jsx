import { useLocation } from "react-router";
import NotificationPopover from "./notifications/NotificationPopover.jsx";
import { getRolePath, getRoleLabel } from "../../constants/roles.js";
import { Icon } from "./ManagementUI";
import { WorkspaceAccountMenu } from "./WorkspaceAccountMenu.jsx";

const pageLabels = {
  "/admin/users": "Tài khoản người dùng",
  "/admin/medical-units": "Đơn vị y tế",
  "/admin/events": "Sự kiện hiến máu",
  "/admin/contents": "Quản lý bài viết",
  "/admin/permissions": "Quản lý quản trị viên",
  "/admin/reports": "Thống kê hoạt động",
  "/medical/unit": "Hồ sơ đơn vị",
  "/medical/employees": "Quản lý nhân sự",
  "/medical/events": "Sự kiện hiến máu",
  "/medical/blood-requests": "Yêu cầu máu",
  "/medical/contents": "Quản lý bài viết",
  "/medical/reports": "Thống kê hoạt động",
};

// Header chỉ dành cho điều hướng; tiêu đề và bộ lọc lớn nằm trong trang.
export default function ManagementHeader({ role, fullName, onOpenMenu }) {
  const { pathname } = useLocation();
  const base = getRolePath(role);
  const page =
    pageLabels[pathname] ??
    (pathname.startsWith("/medical/events/")
      ? "Chi tiết sự kiện"
      : pathname.startsWith("/medical/blood-requests/")
        ? "Chi tiết yêu cầu máu"
        : null) ??
    (pathname.endsWith("/profile")
      ? "Hồ sơ cá nhân"
      : pathname.endsWith("/change-password")
        ? "Đổi mật khẩu"
        : "Tổng quan");
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Mở menu"
          onClick={onOpenMenu}
          className="grid size-10 place-items-center rounded-md transition-colors hover:bg-slate-100 focus-visible:outline-2 motion-reduce:transition-none lg:hidden"
        >
          <Icon name="menu" />
        </button>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-800">
            {page}
          </p>
          <p className="truncate text-xs text-slate-500">
            {getRoleLabel(role)}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {base && <NotificationPopover />}
        <div className="h-8 border-l border-slate-200" />
        <WorkspaceAccountMenu base={base} fullName={fullName} role={role} />
      </div>
    </header>
  );
}
