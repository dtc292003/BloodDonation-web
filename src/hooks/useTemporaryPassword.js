import { useState } from "react";
import { useNavigate } from "react-router";
import authApi from "../api/authApi.js";
import { getApiErrorMessage } from "../utils/apiError.js";
import {
  checkPassword,
  isEmail,
} from "../components/registration/registrationUtils.js";
export default function useTemporaryPassword(initialEmail = "") {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: initialEmail,
    temporaryPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const change = (event) => {
    const { name, value } = event.target;
    setForm((old) => ({ ...old, [name]: value }));
    setError("");
  };
  const submit = async (event) => {
    event.preventDefault();
    if (loading) return;
    const errors = checkPassword(form.newPassword, form.confirmPassword);
    if (!isEmail(form.email) || !form.temporaryPassword) {
      setError("Nhập email và mật khẩu tạm.");
      return;
    }
    if (Object.keys(errors).length) {
      setError(Object.values(errors)[0]);
      return;
    }
    if (form.newPassword === form.temporaryPassword) {
      setError("Mật khẩu mới phải khác mật khẩu tạm.");
      return;
    }
    setLoading(true);
    try {
      await authApi.changeTemporaryPassword({
        email: form.email.trim().toLowerCase(),
        temporaryPassword: form.temporaryPassword,
        newPassword: form.newPassword,
      });
      setForm((old) => ({
        ...old,
        temporaryPassword: "",
        newPassword: "",
        confirmPassword: "",
      }));
      navigate("/login", {
        replace: true,
        state: { notice: "Đã đổi mật khẩu. Hãy đăng nhập bằng mật khẩu mới." },
      });
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };
  return { form, error, loading, change, submit };
}
