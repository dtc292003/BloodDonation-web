import { useState } from "react";
import { useNavigate } from "react-router";
import useAuth from "./useAuth.js";
import usePasswordRecovery from "./usePasswordRecovery.js";
import { getRevision } from "../utils/sessionStore.js";
export default function useChangePassword() {
  const { email, clearSession } = useAuth();
  const navigate = useNavigate();
  const [revision] = useState(getRevision);
  const recovery = usePasswordRecovery({
    initialEmail: email,
    onResetSuccess: () => {
      if (revision !== getRevision()) return;
      clearSession();
      navigate("/login", {
        replace: true,
        state: { notice: "Đã đổi mật khẩu. Vui lòng đăng nhập lại." },
      });
    },
  });
  return { ...recovery, email };
}
