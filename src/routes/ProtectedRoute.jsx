import { Navigate, Outlet, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";
import { hasRequiredPermissions } from "../constants/permissions";
export default function ProtectedRoute({
  allowedRoles,
  requiredPermissions = [],
  permissionMode = "all",
}) {
  const { isAuthenticated, role, permissions, isRestoringSession } = useAuth();
  const location = useLocation();
  if (isRestoringSession)
    return (
      <div
        role="status"
        className="grid min-h-screen place-items-center text-sm text-[#475569]"
      >
        Đang khôi phục phiên đăng nhập...
      </div>
    );
  if (isAuthenticated && role === "USER") {
    return <Navigate to="/" replace />;
  }

  if (!isAuthenticated)
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (
    (allowedRoles && !allowedRoles.includes(role)) ||
    !hasRequiredPermissions(permissions, requiredPermissions, permissionMode)
  )
    return <Navigate to="/forbidden" replace />;
  return <Outlet />;
}
