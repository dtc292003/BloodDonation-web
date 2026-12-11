import { NavLink, Outlet } from "react-router";
import { CITIZEN_NAV } from "../constants/navigation";
import Icon from "../components/ui/Icon";
export default function CitizenAccountLayout() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:py-12">
      <nav
        aria-label="Tài khoản cá nhân"
        className="flex h-fit flex-wrap gap-2 rounded-xl border border-[var(--bd-line,#E2E6EB)] bg-white p-3 lg:flex-col"
      >
        {CITIZEN_NAV.filter((i) => i.enabled).map((i) => (
          <NavLink
            key={i.path}
            to={i.path}
            end
            className={({ isActive }) =>
              `flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium ${isActive ? "bg-[var(--bd-primary-soft,#FDF2F2)] text-[var(--bd-primary,#B4232D)]" : "text-[var(--bd-muted,#475569)] hover:bg-[var(--bd-canvas,#F7F8FA)]"}`
            }
          >
            <Icon name={i.icon} />
            {i.label}
          </NavLink>
        ))}
      </nav>
      <div className="min-w-0">
        <Outlet />
      </div>
    </div>
  );
}
