import { Outlet } from "react-router";
import PublicNavbar from "../components/navigation/PublicNavbar";
import PublicFooter from "../components/navigation/PublicFooter";
import "../styles/module02.css";
export default function PublicLayout() {
  return (
    <div className="bd-public flex min-h-dvh flex-col bg-white">
      <a
        href="#public-main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3"
      >
        Đến nội dung chính
      </a>
      <PublicNavbar />
      <main id="public-main" tabIndex={-1} className="min-w-0 flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
