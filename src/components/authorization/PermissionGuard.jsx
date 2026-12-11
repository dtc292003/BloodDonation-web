import useAuth from "../../hooks/useAuth";
import { hasRequiredPermissions } from "../../constants/permissions";
export default function PermissionGuard({ roles, required = [], mode = "all", fallback = null, children }) {
  const auth = useAuth();
  if (auth.isRestoringSession || !auth.isAuthenticated || (roles && !roles.includes(auth.role)) || !hasRequiredPermissions(auth.permissions || [], required, mode)) return fallback;
  return children;
}
