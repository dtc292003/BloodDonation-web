import { NavLink } from "react-router";

export default function Sidebar({ title, menuItems }) {
  return <aside className="w-full shrink-0 border-b border-[#E2E6EB] bg-white lg:min-h-dvh lg:w-64 lg:border-b-0 lg:border-r">
    <div className="hidden border-b border-[#E2E6EB] px-6 py-5 lg:block"><p className="text-lg font-bold text-[#B4232D]">BloodDonation</p><p className="mt-1 text-sm text-[#475569]">{title}</p></div>
    <nav aria-label="Điều hướng tài khoản" className="flex flex-wrap gap-1.5 p-3 lg:flex-col lg:p-4">
      {menuItems.map((item) => <NavLink key={item.path} to={item.path} end className={({ isActive }) => `flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4232D] ${isActive ? "bg-red-50 text-[#B4232D]" : "text-[#475569] hover:bg-[#F7F8FA] hover:text-[#263445]"}`}>
        <span aria-hidden="true" className="material-symbols-outlined !text-xl">{item.path.endsWith("/profile") ? "person" : "space_dashboard"}</span>{item.label}
      </NavLink>)}
    </nav>
  </aside>;
}
