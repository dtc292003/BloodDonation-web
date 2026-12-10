
import { Link } from "react-router";

export default function ResetSuccess() {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight text-[#263445]">
        Đổi mật khẩu thành công!
      </h1>

      <p className="text-sm leading-6 text-[#475569]">
        Mật khẩu tài khoản đã được cập nhật.
        Bạn có thể đăng nhập bằng mật khẩu mới.
      </p>

      <Link to="/login" className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#B4232D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#941D27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4232D] disabled:cursor-not-allowed disabled:opacity-60">
        Đến trang đăng nhập
      </Link>
    </>
  );
}
