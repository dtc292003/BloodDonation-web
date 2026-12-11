import { Link } from "react-router";
import useAuth from "../hooks/useAuth";
import { getRolePath, ROLES } from "../constants/roles";

export default function HomePage() {
  const { isAuthenticated, isRestoringSession, role } = useAuth();
  return (
    <section
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-8 sm:py-12 lg:py-16"
      aria-labelledby="home-title"
    >
      <div className="grid min-h-[360px] content-center gap-8 rounded-xl border border-[var(--bd-line,#E2E6EB)] bg-[var(--bd-primary-soft,#FDF2F2)] px-6 py-12 sm:px-12 lg:min-h-[420px] lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:items-center lg:px-16">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--bd-primary,#B4232D)]">
            BloodDonation
          </p>
          <h1
            id="home-title"
            className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[var(--bd-ink,#263445)] sm:text-4xl lg:text-5xl"
          >
            Hệ thống quản lý và hỗ trợ kết nối hiến máu
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--bd-muted,#475569)] sm:text-base">
            Kết nối cộng đồng người hiến máu, người cần máu và các đơn vị y tế.
          </p>
          {!isRestoringSession && !isAuthenticated && (
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="inline-flex min-h-12 items-center rounded-lg bg-[var(--bd-primary,#B4232D)] px-5 text-sm font-semibold text-white hover:bg-[var(--bd-primary-hover,#941D27)]"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                className="inline-flex min-h-12 items-center rounded-lg border border-[var(--bd-control-line,#CBD5E1)] bg-white px-5 text-sm font-semibold text-[var(--bd-ink,#263445)]"
              >
                Tạo tài khoản
              </Link>
            </div>
          )}
          {!isRestoringSession && isAuthenticated && role === ROLES.USER && (
            <Link
              to={`${getRolePath(role)}/profile`}
              className="mt-7 inline-flex min-h-12 items-center rounded-lg bg-[var(--bd-primary,#B4232D)] px-5 text-sm font-semibold text-white hover:bg-[var(--bd-primary-hover,#941D27)]"
            >
              Hồ sơ cá nhân
            </Link>
          )}
        </div>
        <div className="hidden min-w-0 rounded-xl border border-[var(--bd-line,#E2E6EB)] bg-white p-6 lg:block">
          <p className="font-semibold text-[var(--bd-ink,#263445)]">
            BloodDonation dành cho
          </p>
          <ul className="mt-4 divide-y divide-[var(--bd-line,#E2E6EB)] text-sm leading-6 text-[var(--bd-muted,#475569)]">
            {[
              "Người hiến máu",
              "Người cần hỗ trợ kết nối hiến máu",
              "Đơn vị y tế",
            ].map((label) => (
              <li key={label} className="py-3">
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
