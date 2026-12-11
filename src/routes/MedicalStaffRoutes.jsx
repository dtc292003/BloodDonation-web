// Route MEDICAL và STAFF; dùng chung trang thông báo.
import { Route } from "react-router";
import { ROLES } from "../constants/roles";
import ProtectedRoute from "./ProtectedRoute";
import ManagementLayout from "../layouts/ManagementLayout";
import MedicalDashboard from "../pages/medical/MedicalDashboard";
import StaffDashboard from "../pages/staff/StaffDashboard";
import NotificationsPage from "../pages/management/NotificationsPage";
import ProfilePage from "../pages/profile/ProfilePage";
import ChangePasswordPage from "../pages/profile/ChangePasswordPage";

export function medicalStaffRoutes() {
  return (
    <>
      <Route element={<ProtectedRoute allowedRoles={[ROLES.MEDICAL]} />}>
        <Route path="/medical" element={<ManagementLayout />}>
          <Route index element={<MedicalDashboard />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="change-password" element={<ChangePasswordPage />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute allowedRoles={[ROLES.STAFF]} />}>
        <Route path="/staff" element={<ManagementLayout />}>
          <Route index element={<StaffDashboard />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="change-password" element={<ChangePasswordPage />} />
        </Route>
      </Route>
    </>
  );
}
