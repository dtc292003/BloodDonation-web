// Điều phối các nhóm Route; không lặp cấu hình quyền giữa các màn hình.
import { Routes, Route, Navigate } from "react-router";
import ManagementEntryPage from "../pages/ManagementEntryPage";
import ForbiddenPage from "../pages/errors/ForbiddenPage";
import NotFoundPage from "../pages/errors/NotFoundPage";
import { adminRoutes } from "./AdminRoutes.jsx";
import { authRoutes } from "./AuthRoutes.jsx";
import { medicalStaffRoutes } from "./MedicalStaffRoutes.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ManagementEntryPage />} />
      <Route path="/user/*" element={<Navigate to="/" replace />} />
      <Route
        path="/register"
        element={<Navigate to="/register-medical" replace />}
      />
      <Route
        path="/register-user"
        element={<Navigate to="/register-medical" replace />}
      />
      {authRoutes()}
      {adminRoutes()}
      {medicalStaffRoutes()}
      <Route path="/forbidden" element={<ForbiddenPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
