import { useState } from "react";
import { useNavigate } from "react-router";
import authApi from "../api/authApi.js";
import useAuth from "./useAuth.js";
import { getRoleLandingPath, ROLES } from "../constants/roles.js";
import { getApiErrorMessage } from "../utils/apiError.js";

export default function useLogin() {
  const navigate = useNavigate();
  const { startSession } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const changeEmail = (value) => {
    setEmail(value);
    setError("");
  };

  const changePassword = (value) => {
    setPassword(value);
    setError("");
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const normalized = email.trim().toLowerCase();

      const data = await authApi.login(normalized, password);

      // ADMIN và STAFF phải đổi mật khẩu tạm
      // trước khi được cấp phiên đăng nhập.
      if (data?.mustChangePassword === true) {
        const allowedRoles = [ROLES.STAFF, ROLES.ADMIN];

        if (!allowedRoles.includes(data.role)) {
          throw new Error("Phản hồi đổi mật khẩu tạm không hợp lệ.");
        }

        // Không lưu mật khẩu tạm vào storage hoặc URL.
        setPassword("");

        navigate("/change-temporary-password", {
          replace: true,
          state: {
            email: normalized,
          },
        });

        return;
      }

      // USER chỉ sử dụng ứng dụng Mobile.
      if (data?.role === ROLES.USER) {
        if (data.refreshToken) {
          try {
            await authApi.logout(data.refreshToken);
          } catch {
            // Không thiết lập phiên đăng nhập Web.
          }
        }

        setPassword("");

        setError(
          "Tài khoản người dân sử dụng ứng dụng di động BloodDonation. Vui lòng đăng nhập trên ứng dụng.",
        );

        return;
      }

      // Xác định trang chủ theo Role.
      const path = getRoleLandingPath(data?.role);

      if (!path) {
        throw new Error("Role không hợp lệ.");
      }

      // Chỉ thiết lập phiên khi đã có token hợp lệ.
      await startSession(data);

      setPassword("");

      navigate(path, {
        replace: true,
      });
    } catch (err) {
      setError(getApiErrorMessage(err, "Đăng nhập thất bại."));
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    password,
    loading,
    error,
    changeEmail,
    changePassword,
    handleLogin,
  };
}
