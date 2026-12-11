// Giữ nguyên các màn Auth V10, chỉ phục vụ Web quản trị.
import { Route } from "react-router";
import GuestRoute from "./GuestRoute";
import AuthLayout from "../layouts/AuthLayout";
import LoginPage from "../pages/auth/LoginPage";
import MedicalRegisterPage from "../pages/auth/MedicalRegisterPage";
import VerifyEmailPage from "../pages/auth/VerifyEmailPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import TemporaryPasswordPage from "../pages/auth/TemporaryPasswordPage";

export function authRoutes() {
  return (
    <Route element={<GuestRoute />}>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register-medical" element={<MedicalRegisterPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route
          path="/change-temporary-password"
          element={<TemporaryPasswordPage />}
        />
      </Route>
    </Route>
  );
}
