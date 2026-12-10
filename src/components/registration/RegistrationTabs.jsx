import { Link } from "react-router";

const TABS = [
  { label: "Cá nhân", value: "USER", path: "/register" },
  { label: "Đơn vị y tế", value: "MEDICAL", path: "/register-medical" },
];

export default function RegistrationTabs({ active }) {
  return (
    <nav aria-label="Loại tài khoản" className="grid grid-cols-2 gap-1 rounded-xl border border-[#E2E6EB] bg-[#F7F8FA] p-1">
      {TABS.map(tab => {
        const selected = active === tab.value;
        return (
          <Link key={tab.value} to={tab.path} aria-current={selected ? "page" : undefined} className={`flex min-h-11 min-w-0 items-center justify-center rounded-lg border px-2 py-2 text-center text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B4232D] ${selected ? "border-[#E2E6EB] bg-white text-[#B4232D]" : "border-transparent text-[#475569] hover:text-[#B4232D]"}`}>
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
