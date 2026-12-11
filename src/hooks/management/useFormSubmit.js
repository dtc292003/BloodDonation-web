import { useRef, useState } from "react";
import { getApiErrorMessage } from "../../utils/apiError.js";
export default function useFormSubmit(onSave, onClose) {
  const lock = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    const data = new FormData(e.currentTarget);
    try {
      await onSave(data);
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return { busy, error, submit };
}
