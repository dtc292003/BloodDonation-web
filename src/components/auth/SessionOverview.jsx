import { Link } from "react-router";
import useAuth from "../../hooks/useAuth";
import { getRoleLabel, getRolePath } from "../../constants/roles";

export default function SessionOverview() {
  const { fullName, email, role, permissions } = useAuth();
  return (
    <section className="max-w-3xl space-y-6">
      <div>
        <h2 className="wrap-break-word text-2xl font-bold tracking-tight text-[#263445]">
          Xin chào, {fullName || email}
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#475569]">
          Thông tin tài khoản đang đăng nhập.
        </p>
      </div>
      <div className="rounded-lg border border-[#E2E6EB] bg-white p-5 sm:p-6">
        <h3 className="font-semibold text-[#263445]">Tài khoản của bạn</h3>
        <dl className="mt-4 divide-y divide-[#E2E6EB] text-sm">
          <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]">
            <dt className="text-[#475569]">Email</dt>
            <dd className="min-w-0 break-all font-medium">{email}</dd>
          </div>
          <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]">
            <dt className="text-[#475569]">Vai trò</dt>
            <dd className="font-medium">{getRoleLabel(role)}</dd>
          </div>
          <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]">
            <dt className="text-[#475569]">Quyền cấp trực tiếp</dt>
            <dd className="font-medium tabular-nums">{permissions.length}</dd>
          </div>
        </dl>
        <Link
          to={`${getRolePath(role)}/profile`}
          className="mt-4 inline-flex min-h-11 items-center rounded-md bg-[#B4232D] px-4 text-sm font-semibold text-white hover:bg-[#941D27] focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Mở hồ sơ cá nhân
        </Link>
      </div>
    </section>
  );
}
