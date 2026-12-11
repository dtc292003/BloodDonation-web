// Khối giao diện AdminQuickLinks: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import { Link } from "react-router";
import { roleNavigation } from "../../../constants/managementNavigation.js";
export function AdminQuickLinks({ detailed, permissions }) {
  return (
    !detailed && (
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Chức năng quản trị</h2>
        <div className="divide-y divide-[#E2E6EB] border-y border-[#E2E6EB]">
          {roleNavigation("ADMIN", permissions)
            .filter((x) => x.path)
            .map((x) => (
              <Link
                key={x.path}
                to={`/admin${x.path}`}
                className="flex items-center justify-between gap-4 py-3 text-sm font-medium hover:text-[#B4232D]"
              >
                {x.label}
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[18px]"
                >
                  chevron_right
                </span>
              </Link>
            ))}
        </div>
      </section>
    )
  );
}
