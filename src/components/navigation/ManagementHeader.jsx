import AccountMenu from "./AccountMenu";
import Icon from "../ui/Icon";
import { getRoleLabel } from "../../constants/roles";
export default function ManagementHeader({ role, title, mobileOpen, onOpen, triggerRef }) {
  return <header className="sticky top-0 z-20 flex min-h-[72px] items-center justify-between gap-3 border-b border-[var(--bd-line,#E2E6EB)] bg-white px-4 sm:px-8">
    <div className="flex min-w-0 items-center gap-3">
      <button ref={triggerRef} type="button" aria-label="Mở điều hướng" aria-haspopup="dialog" aria-expanded={mobileOpen} onClick={onOpen} className="grid size-11 shrink-0 place-items-center rounded-lg border border-[var(--bd-line,#E2E6EB)] lg:hidden"><Icon name="menu"/></button>
      <div className="min-w-0"><p className="truncate text-xs text-[var(--bd-muted,#475569)]">{getRoleLabel(role)}</p><p className="truncate text-sm font-semibold">{title}</p></div>
    </div><AccountMenu/>
  </header>;
}
