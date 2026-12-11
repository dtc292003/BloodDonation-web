import { useRef, useState } from "react";
import { Outlet } from "react-router";
import useAuth from "../hooks/useAuth";
import ManagementSidebar from "../components/management/ManagementSidebar";
import ManagementHeader from "../components/management/ManagementHeader";
import { Icon } from "../components/management/ManagementUI";

// Khung dùng chung ba vai trò; bỏ footer để dành không gian làm việc.
export default function ManagementLayout() {
  const { role, permissions, fullName, userId } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const dialog = useRef(null);
  const closeMenu = () => dialog.current?.close();
  const sidebar = {
    role,
    permissions,
    onNavigate: closeMenu,
    onCollapse: () => setCollapsed((value) => !value),
  };
  return (
    <div
      className="min-h-dvh bg-[#F1F4F8] text-slate-800"
      style={{ fontFamily: '"Be Vietnam Pro", sans-serif' }}
    >
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden transition-[width] duration-250 ease-in-out motion-reduce:transition-none lg:block ${collapsed ? "w-20" : "w-60"}`}
      >
        <ManagementSidebar {...sidebar} collapsed={collapsed} />
      </aside>
      <dialog
        ref={dialog}
        aria-label="Menu quản trị"
        className="management-sidebar-dialog fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(300px,85vw)] max-w-none bg-white p-0 backdrop:bg-slate-950/40 backdrop:backdrop-blur-sm lg:hidden"
        onClick={(event) => {
          if (event.target === dialog.current) closeMenu();
        }}
      >
        <div className="relative h-full">
          <ManagementSidebar {...sidebar} collapsed={false} />
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Đóng menu"
            className="absolute right-1 top-2 grid size-9 place-items-center bg-white text-slate-600"
          >
            <Icon name="close" />
          </button>
        </div>
      </dialog>
      <div
        className={`transition-[padding] duration-250 ease-in-out motion-reduce:transition-none ${collapsed ? "lg:pl-20" : "lg:pl-60"}`}
      >
        <ManagementHeader
          key={`${role}:${userId}`}
          role={role}
          fullName={fullName}
          onOpenMenu={() => dialog.current?.showModal()}
        />
        <main
          id="management-main"
          className="mx-auto min-w-0 max-w-[1600px] p-4 md:p-6 xl:p-7"
        >
          <Outlet key={`${role}:${userId}`} />
        </main>
      </div>
    </div>
  );
}
