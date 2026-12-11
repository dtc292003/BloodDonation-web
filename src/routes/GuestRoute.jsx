import { Navigate, Outlet } from "react-router";
import useAuth from "../hooks/useAuth";
import { getRoleLandingPath } from "../constants/roles";
export default function GuestRoute() {
  const { isAuthenticated, isRestoringSession, role } = useAuth();
  if (isRestoringSession)
    return (
      <div
        role="status"
        className="grid min-h-screen place-items-center text-sm"
      >
        Đang khôi phục phiên...
      </div>
    );
  return isAuthenticated ? (
    <Navigate to={getRoleLandingPath(role) || "/forbidden"} replace />
  ) : (
    <Outlet />
  );
}
