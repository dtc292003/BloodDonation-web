import { useState } from "react";
import { useNavigate } from "react-router";
import { registerMedicalWithDocument } from "../api/registrationApi.js";
import { INITIAL_MEDICAL_FORM, validateMedicalRegistration, buildMedicalRegistrationPayload } from "../utils/medicalRegistration.js";
import { validateDocument } from "../components/registration/registrationUtils.js";
import { ROLES } from "../constants/roles.js";
export default function useMedicalRegistration() {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_MEDICAL_FORM);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const change = event => { const { name, value } = event.target; setForm(old => ({ ...old, [name]: value })); setErrors(old => ({ ...old, [name]: undefined })); setApiError(""); };
  const changeFile = event => {
    const next = Array.from(event.target.files || []);
    setFiles(next); setApiError("");
    setErrors(old => ({ ...old, document: next.length ? next.map(validateDocument).find(Boolean) : "Vui lòng chọn giấy tờ xác minh." }));
  };
  const submit = async event => {
    event.preventDefault(); if (submitting) return;
    const nextErrors = validateMedicalRegistration(form, files); setErrors(nextErrors); setApiError("");
    if (Object.keys(nextErrors).length) return;
    setSubmitting(true);
    const payload = buildMedicalRegistrationPayload(form);
    try { await registerMedicalWithDocument(payload, files); navigate("/verify-email", { state: { email: payload.email, accountType: ROLES.MEDICAL } }); }
    catch (err) { setApiError(err.message || "Không thể đăng ký đơn vị y tế."); }
    finally { setSubmitting(false); }
  };
  return { form, files, errors, apiError, submitting, change, changeFile, submit };
}
