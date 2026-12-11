import { useEffect, useState } from "react";
import { getApiErrorMessage } from "../utils/apiError.js";
export default function useManagementResource(key, load) {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    Promise.resolve()
      .then(() => load(controller.signal))
      .then((data) => {
        if (!controller.signal.aborted)
          setResult({ key, revision, data, error: "" });
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setResult({
            key,
            revision,
            data: null,
            error: getApiErrorMessage(error),
          });
      });
    return () => controller.abort();
  }, [key, revision, load]);
  const current =
    key && result?.key === key && result.revision === revision ? result : null;
  return {
    data: current?.data ?? null,
    error: current?.error ?? "",
    loading: Boolean(key && !current),
    retry: () => setRevision((v) => v + 1),
  };
}
