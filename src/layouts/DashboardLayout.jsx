import { Outlet } from "react-router";
import Sidebar from "../components/navigation/Sidebar";
import useAuth from "../hooks/useAuth";
import { getRolePath } from "../constants/roles";
import LogoutButton from "../components/common/LogoutButton";

export default function DashboardLayout({ title, menuItems }) {
  const { role } = useAuth();
  const links = [...menuItems, { label: "Hồ sơ cá nhân", path: `${getRolePath(role)}/profile` }];
  return <div className="min-h-dvh bg-[#F7F8FA] lg:flex">
    <a href="#workspace-main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Đến nội dung chính</a>
    <Sidebar title={title} menuItems={links} />
    <div className="min-w-0 flex-1">
      <header className="flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-[#E2E6EB] bg-white px-4 py-3 sm:px-8"><h1 className="min-w-0 text-lg font-semibold text-[#263445]">{title}</h1><LogoutButton /></header>
      <main id="workspace-main" className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-8"><Outlet /></main>
    </div>
  </div>;
}
