import { Link, Outlet, useLocation } from "react-router";
import BrandLogo from "../components/branding/BrandLogo";
import AuthContextPanel from "../components/auth/AuthContextPanel";

export default function AuthLayout() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "").toLowerCase();
  const login = path === "/login";
  const register = ["/register", "/register-medical"].includes(path);
  const skip = (
    <a
      href="#auth-main"
      className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3"
    >
      Đến nội dung chính
    </a>
  );

  if (login || register) {
    return (
      <div
        className={`min-h-dvh bg-[#F5F5F8] text-[#263445] ${login ? "flex flex-col justify-center" : ""} px-3 py-4 sm:px-6 sm:py-8 lg:px-8`}
      >
        {skip}
        <div
          className={`mx-auto grid w-full min-w-0 rounded-xl border border-[#E3E5EB] bg-white shadow-[0_8px_28px_rgba(38,52,69,0.09)] ${login ? "max-w-[1040px] md:min-h-[570px] md:grid-cols-2" : "max-w-[1200px] lg:grid-cols-[minmax(0,40%)_minmax(0,1fr)]"}`}
        >
          <AuthContextPanel mode={login ? "login" : "register"} />
          <div
            className={`flex min-w-0 flex-col ${login ? "px-5 py-5 sm:px-10 md:px-9 lg:px-12" : "px-5 py-6 sm:px-8 lg:px-10 xl:px-12"}`}
          >
            <header className="flex min-w-0 items-center justify-between gap-3">
              <BrandLogo />
              <Link
                to={login ? "/" : "/login"}
                className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-medium text-[#475569] hover:text-[#B4232D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4232D]"
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined !text-lg"
                >
                  arrow_back
                </span>
                {login ? "Trang chủ" : "Đăng nhập"}
              </Link>
            </header>
            <main
              id="auth-main"
              tabIndex={-1}
              className={`flex min-w-0 flex-1 flex-col outline-none ${login ? "justify-center py-5 sm:py-7" : "pt-7 pb-3 sm:pt-9"}`}
            >
              <div
                className={`mx-auto w-full min-w-0 ${login ? "max-w-[360px]" : "max-w-[650px]"}`}
              >
                <Outlet />
              </div>
            </main>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#F7F8FA] text-[#263445]">
      {skip}
      <header className="border-b border-[#E2E6EB] bg-white">
        <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          <BrandLogo />
          <Link
            to="/"
            className="inline-flex min-h-11 items-center text-sm font-semibold hover:text-[#B4232D] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Trang chủ
          </Link>
        </div>
      </header>
      <main
        id="auth-main"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-7xl flex-1 items-start px-4 py-8 sm:px-8 lg:items-center lg:py-12"
      >
        <div className="mx-auto grid w-full min-w-0 max-w-5xl items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-12">
          <AuthContextPanel />
          <section
            aria-label="Tài khoản BloodDonation"
            className="mx-auto w-full min-w-0 rounded-xl border border-[#E2E6EB] bg-white p-5 sm:p-8"
          >
            <Outlet />
          </section>
        </div>
      </main>
      <footer className="border-t border-[#E2E6EB] px-4 py-5 text-center text-xs leading-6 text-[#475569]">
        © {new Date().getFullYear()} BloodDonation. Hệ thống quản lý và hỗ trợ
        kết nối hiến máu.
      </footer>
    </div>
  );
}
