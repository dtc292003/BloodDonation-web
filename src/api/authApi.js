import { httpTransport } from "./httpTransport.js";
const authApi = {
  login: (email, password) => httpTransport.post("/auth/login", { email, password }).then(r => r.data),
  refresh: refreshToken => httpTransport.post("/auth/refresh", { refreshToken }).then(r => r.data),
  logout: refreshToken => httpTransport.post("/auth/logout", { refreshToken }).then(r => r.data),
  changeTemporaryPassword: payload => httpTransport.post("/auth/change-temporary-password", payload).then(r => r.data),
};
export default authApi;
