import { httpTransport } from "./httpTransport.js";
import { readApiData } from "../utils/apiError.js";
import { ROLES } from "../constants/roles.js";
export const registerUser = data => readApiData(httpTransport.post("/auth/register", { ...data, roleName: ROLES.USER }));
export function registerMedicalWithDocument(data, documents) {
  if (!Array.isArray(documents) || !documents.length) throw new Error("Vui lòng chọn giấy tờ xác minh.");
  const body = new FormData();
  body.append("request", new Blob([JSON.stringify(data)], { type: "application/json" }));
  documents.forEach(file => body.append("document", file, file.name));
  return readApiData(httpTransport.post("/auth/register-medical-with-document", body, { timeout: 60000 }));
}
