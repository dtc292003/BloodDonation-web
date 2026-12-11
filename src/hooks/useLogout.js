import { useState } from "react";
import { useNavigate } from "react-router";
import useAuth from "./useAuth.js";
import { getRevision } from "../utils/sessionStore.js";
export default function useLogout() {
  const { logoutSession } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  async function logout() {
    if (loading) return;
    setLoading(true);
    const operation = logoutSession();
    const revision = getRevision();
    navigate("/login", { replace: true });
    try {
      await operation;
    } catch {
      if (revision === getRevision())
        navigate("/login", {
          replace: true,
          state: {
            notice:
              "Đã thoát khỏi thiết bị này, nhưng chưa xác nhận thu hồi phiên tại máy chủ.",
          },
        });
    }
  }
  return { loading, logout };
}
