import axios from "axios";
import { BASE_URL } from "./httpTransport.js";
import { getSession, getRevision, refreshSession, clearSession } from "../utils/sessionStore.js";

const axiosClient = axios.create({ baseURL: BASE_URL, timeout: 15000 });
axiosClient.interceptors.request.use(config => {
  const revision = getRevision();
  if (config._sessionRevision !== undefined && config._sessionRevision !== revision) {
    throw new Error("Phiên đăng nhập đã thay đổi.");
  }
  config._sessionRevision = revision;
  const token = getSession().accessToken;
  if (token) config.headers.set("Authorization", `Bearer ${token}`);
  return config;
});
axiosClient.interceptors.response.use(response => response, async error => {
  const config = error.config;
  if (!config || error.response?.status !== 401 || config._sessionRevision !== getRevision()) throw error;
  if (config._retry) { clearSession(); throw error; }
  const previous = config.headers?.get?.("Authorization");
  if (!previous?.startsWith("Bearer ") || !getSession().accessToken) throw error;
  config._retry = true;
  // Một request khác có thể đã refresh xong trước khi 401 đến.
  if (previous === `Bearer ${getSession().accessToken}`) await refreshSession();
  if (config._sessionRevision !== getRevision() || !getSession().accessToken) throw error;
  return axiosClient(config);
});
export default axiosClient;
