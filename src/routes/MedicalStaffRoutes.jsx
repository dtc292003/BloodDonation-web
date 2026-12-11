// Route MEDICAL và STAFF; thông báo mở tại Header, route cũ chuyển về tổng quan.
import { Navigate, Route } from "react-router";
import { ROLES } from "../constants/roles";
import ProtectedRoute from "./ProtectedRoute";
import ManagementLayout from "../layouts/ManagementLayout";
import MedicalDashboard from "../pages/medical/MedicalDashboard";
import MedicalUnitPage from "../pages/medical/MedicalUnitPage.jsx";
import EmployeeManagementPage from "../pages/medical/EmployeeManagementPage.jsx";
import MedicalEventListPage from "../pages/medical/MedicalEventListPage.jsx";
import MedicalEventDetailPage from "../pages/medical/MedicalEventDetailPage.jsx";
import BloodRequestListPage from "../pages/medical/BloodRequestListPage.jsx";
import BloodRequestDetailPage from "../pages/medical/BloodRequestDetailPage.jsx";
import ContentPage from "../pages/management/ContentPage.jsx";
import StaffDashboard from "../pages/staff/StaffDashboard";
import ProfilePage from "../pages/profile/ProfilePage";
import ChangePasswordPage from "../pages/profile/ChangePasswordPage";

export function medicalStaffRoutes() {
  return (
    <>
      <Route element={<ProtectedRoute allowedRoles={[ROLES.MEDICAL]} />}>
        <Route path="/medical" element={<ManagementLayout />}>
          <Route index element={<MedicalDashboard />} />
          <Route path="unit" element={<MedicalUnitPage />} />
          <Route path="employees" element={<EmployeeManagementPage />} />
          <Route path="events" element={<MedicalEventListPage />} />
          <Route path="events/:eventId" element={<MedicalEventDetailPage />} />
          <Route path="blood-requests" element={<BloodRequestListPage />} />
          <Route
            path="blood-requests/:requestId"
            element={<BloodRequestDetailPage />}
          />
          <Route path="contents" element={<ContentPage />} />
          <Route
            path="reports"
            element={<MedicalDashboard key="medical-reports" />}
          />
          <Route path="profile" element={<ProfilePage />} />
          <Route
            path="notifications"
            element={<Navigate to="/medical" replace />}
          />
          <Route path="change-password" element={<ChangePasswordPage />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute allowedRoles={[ROLES.STAFF]} />}>
        <Route path="/staff" element={<ManagementLayout />}>
          <Route index element={<StaffDashboard />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route
            path="notifications"
            element={<Navigate to="/staff" replace />}
          />
          <Route path="change-password" element={<ChangePasswordPage />} />
        </Route>
      </Route>
    </>
  );
}
