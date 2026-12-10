import { httpTransport } from "./httpTransport.js";
import { readApiData } from "../utils/apiError.js";
export const forgotPassword = email => readApiData(httpTransport.post("/auth/forgot-password", { email: email.trim().toLowerCase() }));
export const resetPassword = (email, otp, newPassword) => readApiData(httpTransport.post("/auth/reset-password", { email: email.trim().toLowerCase(), otp: otp.trim(), newPassword }));
