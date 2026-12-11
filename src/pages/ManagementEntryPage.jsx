import { useEffect } from "react";
import { Link, Navigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { getRolePath } from "../constants/roles";
import { Icon } from "../components/management/ManagementUI";
export default function ManagementEntryPage() {
  const { role, isAuthenticated, isRestoringSession, logoutSession } =
    useAuth();
  const isCitizen = isAuthenticated && role === "USER";
  useEffect(() => {
    if (isCitizen) void logoutSession().catch(() => {});
  }, [isCitizen, logoutSession]);
  if (isRestoringSession || isCitizen)
    return (
      <main
        className="grid min-h-dvh place-items-center bg-[#F7F8FA]"
        role="status"
      >
        Đang kiểm tra phiên đăng nhập…
      </main>
    );
  if (isAuthenticated && ["ADMIN", "MEDICAL", "STAFF"].includes(role))
    return <Navigate to={getRolePath(role)} replace />;
  return (
    <main
      className="grid min-h-dvh place-items-center bg-[#F7F8FA] p-5"
      style={{ fontFamily: '"Be Vietnam Pro", sans-serif' }}
    >
      <section className="w-full max-w-xl rounded-2xl border border-[#E2E6EB] bg-white p-8 text-center sm:p-12">
        <span className="mx-auto grid size-14 place-items-center rounded-xl bg-[#FBEDEF] text-[#B4232D]">
          <Icon name="bloodtype" className="text-[32px]" />
        </span>
        <h1 className="mt-6 text-3xl font-bold text-[#263445]">
          BloodDonation
        </h1>
        <p className="mt-3 text-sm leading-7 text-[#475569]">
          Cổng quản lý dành cho đơn vị y tế, nhân viên và quản trị viên. Người
          dân sử dụng ứng dụng di động BloodDonation.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link
            to="/login"
            className="rounded-lg bg-[#B4232D] px-4 py-3 text-sm font-semibold text-white"
          >
            Đăng nhập
          </Link>
          <Link
            to="/register-medical"
            className="rounded-lg border border-[#E2E6EB] px-4 py-3 text-sm font-semibold text-[#263445]"
          >
            Đăng ký đơn vị y tế
          </Link>
        </div>
        <p className="mt-6 text-xs text-[#64748B]">
          Không đăng ký tài khoản nhân viên hoặc quản trị viên công khai.
        </p>
      </section>
    </main>
  );
}
