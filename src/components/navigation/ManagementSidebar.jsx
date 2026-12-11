import { NavLink } from "react-router";
import BrandLogo from "../branding/BrandLogo";
import Icon from "../ui/Icon";
import { getRoleLabel } from "../../constants/roles";

export function ManagementMenu({ items, onNavigate }) {
  return (
    <nav aria-label="Điều hướng quản lý" className="grid gap-1">
      {items.map(item => <NavLink key={item.path} end={item.path.split("/").length === 2} to={item.path} onClick={onNavigate} className={({isActive}) => `flex min-h-11 min-w-0 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${isActive ? "bg-[var(--bd-primary-soft,#FDF2F2)] text-[var(--bd-primary,#B4232D)]" : "text-[var(--bd-muted,#475569)] hover:bg-[var(--bd-canvas,#F7F8FA)] hover:text-[var(--bd-ink,#263445)]"}`}><Icon name={item.icon}/><span className="bd-wrap">{item.label}</span></NavLink>)}
    </nav>
  );
}
export default function ManagementSidebar({ role, items }) {
  return <aside className="hidden border-r border-[var(--bd-line,#E2E6EB)] bg-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:overflow-y-auto">
    <div className="border-b border-[var(--bd-line,#E2E6EB)] px-5 py-5"><BrandLogo/><p className="mt-2 text-xs font-semibold text-[var(--bd-muted,#475569)]">{getRoleLabel(role)}</p></div>
    <div className="flex-1 p-4"><p className="mb-3 px-3 text-xs font-medium text-[var(--bd-muted,#475569)]">KHÔNG GIAN LÀM VIỆC</p><ManagementMenu items={items}/></div>
    <div className="border-t border-[var(--bd-line,#E2E6EB)] p-5 text-xs text-[var(--bd-muted,#475569)]">BloodDonation</div>
  </aside>;
}
