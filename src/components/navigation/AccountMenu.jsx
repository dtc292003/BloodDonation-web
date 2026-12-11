import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import useAuth from "../../hooks/useAuth";
import useLogout from "../../hooks/useLogout";
import { getRoleLabel, getRolePath, ROLES } from "../../constants/roles";
import { CITIZEN_NAV, getManagementNav } from "../../constants/navigation";
import Icon from "../ui/Icon";

export default function AccountMenu() {
  const { fullName, email, role, permissions } = useAuth();
  const { loading, logout } = useLogout();
  const root = useRef(null);
  const trigger = useRef(null);
  const id = useId();
  const { key } = useLocation();
  const [openedOn, setOpenedOn] = useState(null);
  const open = openedOn === key;
  const path = getRolePath(role);
  const links = role === ROLES.USER ? CITIZEN_NAV.filter(i => i.enabled) : getManagementNav(role, permissions).filter(i => [ `${path}/profile`, `${path}/change-password` ].includes(i.path));
  useEffect(() => {
    if (!open) return;
    const closeOutside = event => { if (!root.current?.contains(event.target)) setOpenedOn(null); };
    const escape = event => { if (event.key === "Escape") { setOpenedOn(null); trigger.current?.focus(); } };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  if (!path) return null;
  return (
    <div ref={root} className="relative min-w-0">
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={open ? id : undefined} aria-label="Menu tài khoản" onClick={() => setOpenedOn(open ? null : key)} className="flex min-h-11 max-w-[210px] items-center gap-2 rounded-lg px-1 text-left hover:bg-[var(--bd-canvas,#F7F8FA)] sm:px-2">
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--bd-primary-soft,#FDF2F2)] text-sm font-semibold text-[var(--bd-primary,#B4232D)]">{(fullName || email || "U").trim().slice(0,1).toUpperCase()}</span>
        <span className="hidden min-w-0 truncate text-sm font-medium md:block">{fullName || email}</span><Icon name="expand_more" />
      </button>
      {open && <div id={id} className="absolute right-0 z-40 mt-2 w-[min(280px,calc(100vw_-_2rem))] rounded-xl border border-[var(--bd-line,#E2E6EB)] bg-white p-2 shadow-lg">
        <div className="border-b border-[var(--bd-line,#E2E6EB)] p-3"><p className="bd-wrap text-sm font-semibold">{fullName || email}</p><p className="mt-1 bd-wrap text-xs text-[var(--bd-muted,#475569)]">{email}</p><p className="mt-1 text-xs text-[var(--bd-muted,#475569)]">{getRoleLabel(role)}</p></div>
        {links.map(item => <Link key={item.path} to={item.path} onClick={() => setOpenedOn(null)} className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm hover:bg-[var(--bd-canvas,#F7F8FA)]"><Icon name={item.icon}/>{item.label}</Link>)}
        <button type="button" disabled={loading} onClick={() => { setOpenedOn(null); logout(); }} className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm text-[var(--bd-primary,#B4232D)] hover:bg-[var(--bd-primary-soft,#FDF2F2)]"><Icon name="logout"/>Đăng xuất</button>
      </div>}
    </div>
  );
}
