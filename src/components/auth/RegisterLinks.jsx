import { Link } from "react-router";

export default function RegisterLinks() {
  return (
    <div className="mt-6 border-t border-[#E2E6EB] pt-3 text-center text-sm">
      <p className="leading-6 text-[#475569]">Chưa có tài khoản?{" "}<Link to="/register" className="inline-flex min-h-11 items-center font-semibold text-[#B4232D] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">Đăng ký cá nhân</Link></p>
      <Link to="/register-medical" className="inline-flex min-h-11 items-center justify-center gap-2 font-medium text-[#475569] underline-offset-4 hover:text-[#B4232D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
        Đăng ký đơn vị y tế <span aria-hidden="true" className="material-symbols-outlined !text-lg">arrow_forward</span>
      </Link>
    </div>
  );
}
