import { useEffect, useRef } from "react";
import { Link } from "react-router";
import useLogout from "../../hooks/useLogout.js";
import { Icon } from "./ManagementUI";

// Dropdown native: đóng khi chọn mục, nhấn Escape hoặc bấm ra ngoài.
export function WorkspaceAccountMenu({ base, fullName, role }) {
  const menu = useRef(null);
  const { logout, loading } = useLogout();
  const close = () => {
    if (menu.current) menu.current.open = false;
  };

  useEffect(() => {
    function outside(event) {
      const node = menu.current;
      if (node?.open && !node.contains(event.target)) node.open = false;
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  const rowClass =
    "flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors duration-150 hover:bg-slate-50 motion-reduce:transition-none";
  return (
    <details
      ref={menu}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      <summary className="flex cursor-pointer list-none items-center gap-2 px-2 py-2 text-sm marker:content-none">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-slate-200 font-semibold text-slate-700">
          {fullName?.trim()?.[0]?.toUpperCase() || "?"}
        </span>
        <span className="hidden max-w-40 truncate font-medium sm:block">
          {fullName || "Tài khoản"}
        </span>
        <Icon name="expand_more" className="text-lg text-slate-500" />
      </summary>
      <div className="management-account-panel absolute right-0 top-full z-40 mt-2 w-56 rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
        <Link to={`${base}/profile`} onClick={close} className={rowClass}>
          <Icon name="person" /> Hồ sơ cá nhân
        </Link>
        {role === "MEDICAL" && (
          <Link to={`${base}/unit`} onClick={close} className={rowClass}>
            <Icon name="domain" /> Hồ sơ đơn vị
          </Link>
        )}
        <Link
          to={`${base}/change-password`}
          onClick={close}
          className={rowClass}
        >
          <Icon name="lock" /> Đổi mật khẩu
        </Link>
        <button
          type="button"
          disabled={loading}
          onClick={logout}
          className={`${rowClass} border-t border-slate-200 text-[#B4232D]`}
        >
          <Icon name="logout" /> {loading ? "Đang đăng xuất…" : "Đăng xuất"}
        </button>
      </div>
    </details>
  );
}
