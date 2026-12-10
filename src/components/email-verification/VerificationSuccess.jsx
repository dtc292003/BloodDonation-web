import { Link } from "react-router";

export default function VerificationSuccess({ email, accountType }) {
  return (
    <div className="w-full min-w-0 space-y-5">
      <section className="space-y-5" role="status">
        <span
          className="material-symbols-outlined !text-4xl text-[#B4232D]"
          aria-hidden="true"
        >
          verified
        </span>

        <h1 className="text-2xl font-bold tracking-tight text-[#263445]">Xác minh email thành công</h1>

        <p className="text-sm leading-6 text-[#475569]">
          Email <strong>{email}</strong> đã được xác minh.
        </p>

        {accountType === "MEDICAL" && (
          <p className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            Tài khoản MEDICAL vẫn cần được ADMIN phê duyệt trước khi sử dụng các
            chức năng dành cho đơn vị y tế.
          </p>
        )}

        <Link to="/login" className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#B4232D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#941D27] focus-visible:outline-2 focus-visible:outline-offset-2">
          Đến trang đăng nhập
        </Link>
      </section>
    </div>
  );
}
