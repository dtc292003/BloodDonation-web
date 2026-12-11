import { Link, useLocation } from "react-router";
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
};

// Header chỉ dành cho điều hướng; tiêu đề và bộ lọc lớn nằm trong trang.
export default function ManagementHeader({ role, fullName, onOpenMenu }) {
  const { pathname } = useLocation();
  const base = getRolePath(role);
  const page =
    pageLabels[pathname] ??
    (pathname.endsWith("/notifications")
      ? "Thông báo"
      : pathname.endsWith("/profile")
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
          className="grid size-10 place-items-center lg:hidden"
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
        {base && (
          <Link
            to={`${base}/notifications`}
            aria-label="Thông báo"
            title="Thông báo"
            className="grid size-10 place-items-center text-slate-600 hover:bg-slate-100"
          >
            <Icon name="notifications" />
          </Link>
        )}
        <div className="h-8 border-l border-slate-200" />
        <WorkspaceAccountMenu base={base} fullName={fullName} />
      </div>
    </header>
  );
}
