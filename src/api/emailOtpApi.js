import { httpTransport } from "./httpTransport.js";
import { readApiData } from "../utils/apiError.js";
export const verifyEmail = (email, otp) => readApiData(httpTransport.post("/auth/verify-email", { email, otp }));
export const resendEmailOtp = email => readApiData(httpTransport.post("/auth/resend-otp", { email }));
