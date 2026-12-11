import { useState } from "react";
import useAuth from "./useAuth.js";
import { updateUser } from "../api/userApi.js";
import { isPastDate } from "../components/registration/registrationUtils.js";
import { getApiErrorMessage } from "../utils/apiError.js";
const keys = [
  "fullName",
  "phoneNumber",
  "dateOfBirth",
  "gender",
  "avatarUrl",
  "address",
];
const toForm = (user) =>
  Object.fromEntries(keys.map((key) => [key, user[key] ?? ""]));
export default function useProfileForm(profile) {
  const { userId, updateSessionProfile } = useAuth();
  const [form, setForm] = useState(() => toForm(profile));
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const change = (event) => {
    const { name, value } = event.target;
    setForm((old) => ({ ...old, [name]: value }));
    setError("");
    setNotice("");
  };
  const submit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setError("");
    setNotice("");
    if (!form.fullName.trim() || form.fullName.trim().length > 150) {
      setError("Họ tên không hợp lệ.");
      return;
    }
    if (
      form.phoneNumber.length > 20 ||
      form.address.length > 255 ||
      form.avatarUrl.length > 500
    ) {
      setError("Thông tin vượt quá độ dài cho phép.");
      return;
    }
    if (form.dateOfBirth && !isPastDate(form.dateOfBirth)) {
      setError("Ngày sinh phải là ngày trong quá khứ.");
      return;
    }
    if (form.gender && !["NAM", "NU", "KHAC"].includes(form.gender)) {
      setError("Giới tính không hợp lệ.");
      return;
    }
    if (form.avatarUrl) {
      try {
        if (!["http:", "https:"].includes(new URL(form.avatarUrl).protocol))
          throw new Error();
      } catch {
        setError("URL ảnh đại diện phải dùng HTTP hoặc HTTPS.");
        return;
      }
    }
    const payload = Object.fromEntries(
      keys.map((key) => [key, form[key].trim() || null]),
    );
    setLoading(true);
    try {
      const updated = await updateUser(userId, payload);
      setForm(toForm(updated));
      updateSessionProfile(updated);
      setNotice("Đã cập nhật hồ sơ.");
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };
  return { form, error, notice, loading, change, submit };
}
