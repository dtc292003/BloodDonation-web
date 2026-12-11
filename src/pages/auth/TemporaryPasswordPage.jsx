import { Link, useLocation } from "react-router";
import useTemporaryPassword from "../../hooks/useTemporaryPassword";
import TemporaryPasswordForm from "../../components/auth/TemporaryPasswordForm";
export default function TemporaryPasswordPage() {
  const { state } = useLocation();
  const model = useTemporaryPassword(
    typeof state?.email === "string" ? state.email : "",
  );
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#263445]">Đổi mật khẩu tạm</h1>
        <p className="mt-2 text-sm leading-6 text-[#475569]">
          Nhân viên cần đặt mật khẩu mới trước khi sử dụng hệ thống. Nhập lại
          mật khẩu tạm đã được gửi qua email.
        </p>
      </div>
      <TemporaryPasswordForm {...model} />
      <Link
        to="/login"
        className="text-sm font-medium text-[#B4232D] hover:underline"
      >
        Quay về đăng nhập
      </Link>
    </div>
  );
}
