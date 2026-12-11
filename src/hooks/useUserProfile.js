import { useEffect, useState } from "react";
import { getUser } from "../api/userApi.js";
import { getApiErrorMessage } from "../utils/apiError.js";
import useAuth from "./useAuth.js";
export default function useUserProfile() {
  const { userId } = useAuth();
  const [result, setResult] = useState({
    profile: null,
    error: "",
    loading: true,
  });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    getUser(userId)
      .then((profile) => {
        if (active) setResult({ profile, error: "", loading: false });
      })
      .catch((error) => {
        if (active)
          setResult({
            profile: null,
            error: getApiErrorMessage(error),
            loading: false,
          });
      });
    return () => {
      active = false;
    };
  }, [userId, attempt]);
  const retry = () => {
    setResult({ profile: null, error: "", loading: true });
    setAttempt((n) => n + 1);
  };
  return { ...result, retry };
}
