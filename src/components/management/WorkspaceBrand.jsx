import { Link } from "react-router";
import logo from "../../assets/Logo.png";

// Dùng chính tài nguyên logo Auth hiện có, không tạo biểu tượng thay thế.
export function WorkspaceBrand({ base, collapsed, onNavigate }) {
  return (
    <Link
      to={base}
      onClick={onNavigate}
      aria-label="BloodDonation – Tổng quan"
      className="flex h-16 shrink-0 items-center justify-center border-b border-slate-200 bg-white px-3"
    >
      <img
        src={logo}
        alt="BloodDonation"
        className={
          collapsed
            ? "max-h-11 w-full object-contain"
            : "h-12 max-w-full object-contain"
        }
      />
    </Link>
  );
}
