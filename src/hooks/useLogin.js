import { useState } from "react";
import { useNavigate } from "react-router";
import authApi from "../api/authApi.js";
import useAuth from "./useAuth.js";
import { getRolePath, ROLES } from "../constants/roles.js";
import { getApiErrorMessage } from "../utils/apiError.js";

export default function useLogin() {
  const navigate = useNavigate();
  const { startSession } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const changeEmail = value => { setEmail(value); setError(""); };
  const changePassword = value => { setPassword(value); setError(""); };
  const handleLogin = async event => {
    event.preventDefault();
    if (loading) return;
    setLoading(true); setError("");
    try {
      const normalized = email.trim().toLowerCase();
      const data = await authApi.login(normalized, password);
      if (data?.mustChangePassword === true) {
        if (data.role !== ROLES.STAFF) throw new Error("Phản hồi đổi mật khẩu tạm không hợp lệ.");
        // Chỉ truyền email; không đưa mật khẩu vào history, storage hay URL.
        setPassword("");
        navigate("/change-temporary-password", { replace: true, state: { email: normalized } });
        return;
      }
      const path = getRolePath(data?.role);
      if (!path) throw new Error("Role không hợp lệ.");
      await startSession(data);
      setPassword("");
      navigate(path, { replace: true });
    } catch (err) { setError(getApiErrorMessage(err, "Đăng nhập thất bại.")); }
    finally { setLoading(false); }
  };
  return { email, password, loading, error, changeEmail, changePassword, handleLogin };
}
