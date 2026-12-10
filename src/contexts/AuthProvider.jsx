import { useEffect, useMemo, useSyncExternalStore } from "react";
import { AuthContext } from "./AuthContext";
import { getSession, subscribeSession, startSession, clearSession, refreshSession, logoutSession, updateSessionProfile } from "../utils/sessionStore";

export default function AuthProvider({ children }) {
  const session = useSyncExternalStore(subscribeSession, getSession);
  useEffect(() => {
    if (getSession().isRestoringSession) refreshSession().catch(() => {});
  }, []);
  const value = useMemo(() => ({ ...session, isAuthenticated: Boolean(session.accessToken),
    startSession, clearSession, logoutSession, updateSessionProfile }), [session]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
