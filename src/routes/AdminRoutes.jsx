// React Router yêu cầu Route/Fragment trực tiếp; hàm này trả về cây Route, không chứa hook.
import { Route } from "react-router";
import { ROLES } from "../constants/roles";
import { PERMISSIONS as P } from "../constants/permissions";
import ProtectedRoute from "./ProtectedRoute";
import ManagementLayout from "../layouts/ManagementLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminUsersPage from "../pages/admin/AdminUsersPage";
import AdminMedicalUnitsPage from "../pages/admin/AdminMedicalUnitsPage";
import AdminEventsPage from "../pages/admin/AdminEventsPage";
import AdminContentPage from "../pages/admin/AdminContentPage";
import AdminPermissionsPage from "../pages/admin/AdminPermissionsPage";
import AdminNotificationsPage from "../pages/admin/AdminNotificationsPage";
import ProfilePage from "../pages/profile/ProfilePage";
import ChangePasswordPage from "../pages/profile/ChangePasswordPage";

export function adminRoutes() {
  return (
    <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
      <Route path="/admin" element={<ManagementLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="change-password" element={<ChangePasswordPage />} />
        <Route path="notifications" element={<AdminNotificationsPage />} />
        {/* Mỗi trang nghiệp vụ có guard riêng, không chỉ ẩn Sidebar. */}
        <Route
          element={
            <ProtectedRoute requiredPermissions={[P.ADMIN_MANAGE_USERS]} />
          }
        >
          <Route path="users" element={<AdminUsersPage />} />
        </Route>
        <Route
          element={
            <ProtectedRoute
              requiredPermissions={[P.ADMIN_REVIEW_MEDICAL_UNITS]}
            />
          }
        >
          <Route path="medical-units" element={<AdminMedicalUnitsPage />} />
        </Route>
        <Route
          element={
            <ProtectedRoute requiredPermissions={[P.ADMIN_REVIEW_EVENTS]} />
          }
        >
          <Route path="events" element={<AdminEventsPage />} />
        </Route>
        <Route
          element={
            <ProtectedRoute requiredPermissions={[P.ADMIN_MANAGE_CONTENT]} />
          }
        >
          <Route path="contents" element={<AdminContentPage />} />
        </Route>
        <Route
          element={
            <ProtectedRoute
              requiredPermissions={[P.ADMIN_MANAGE_ADMIN_PERMISSIONS]}
            />
          }
        >
          <Route path="permissions" element={<AdminPermissionsPage />} />
        </Route>
        <Route
          element={
            <ProtectedRoute requiredPermissions={[P.ADMIN_VIEW_REPORTS]} />
          }
        >
          <Route
            path="reports"
            element={<AdminDashboard key="report-detail" detailed />}
          />
        </Route>
      </Route>
    </Route>
  );
}
