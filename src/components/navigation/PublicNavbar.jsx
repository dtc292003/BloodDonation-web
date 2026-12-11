import { Link, NavLink } from "react-router";
import useAuth from "../../hooks/useAuth";
import { getRoleLandingPath, ROLES } from "../../constants/roles";
import BrandLogo from "../branding/BrandLogo";
import AccountMenu from "./AccountMenu";
import { PUBLIC_NAV } from "../../constants/navigation";

export default function PublicNavbar() {
  const auth = useAuth();
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--bd-line,#E2E6EB)] bg-white">
      <div className="mx-auto grid max-w-7xl min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-8">
        <div className="min-w-0 py-2 [&_img]:max-w-full"><BrandLogo /></div>
        <nav aria-label="Điều hướng chính" className="col-span-2 row-start-2 flex min-w-0 flex-wrap gap-x-6 lg:col-span-1 lg:col-start-2 lg:row-start-1">
          {PUBLIC_NAV.filter(item => item.enabled).map(item => (
            <NavLink key={item.path} end to={item.path} className={({isActive}) => `inline-flex min-h-11 items-center border-b-2 text-sm font-medium lg:min-h-[72px] ${isActive ? "border-[var(--bd-primary,#B4232D)] text-[var(--bd-primary,#B4232D)]" : "border-transparent text-[var(--bd-muted,#475569)] hover:text-[var(--bd-primary,#B4232D)]"}`}>{item.label}</NavLink>
          ))}
        </nav>
        <div className="col-start-2 row-start-1 flex min-w-0 items-center justify-end gap-1 py-2 sm:gap-3 lg:col-start-3">
          {auth.isRestoringSession ? <span role="status" className="text-xs text-[var(--bd-muted,#475569)]">Đang tải…</span> : auth.isAuthenticated ? (
            <>
              {auth.role !== ROLES.USER && <Link to={getRoleLandingPath(auth.role) || "/"} className="inline-flex min-h-11 items-center whitespace-nowrap text-xs font-semibold text-[var(--bd-primary,#B4232D)]">Quản lý</Link>}
              <AccountMenu />
            </>
          ) : (
            <>
              <Link to="/login" className="inline-flex min-h-11 items-center whitespace-nowrap px-1 text-xs font-medium sm:px-2 sm:text-sm">Đăng nhập</Link>
              <Link to="/register" className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg bg-[var(--bd-primary,#B4232D)] px-2.5 text-xs font-semibold text-white hover:bg-[var(--bd-primary-hover,#941D27)] sm:px-4 sm:text-sm">Đăng ký</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
