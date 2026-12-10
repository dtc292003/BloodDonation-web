import { httpTransport } from "./httpTransport.js";
// Không dùng interceptor tại đây để tránh deadlock khi refresh cần tải quyền.
export const getMyPermissions = accessToken => httpTransport.get("/permissions/me", {
  headers: { Authorization: `Bearer ${accessToken}` },
}).then(r => r.data);
