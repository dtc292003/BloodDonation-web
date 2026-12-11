import axiosClient from "../axiosClient.js";
import { id, get } from "../shared/managementHttp.js";
import { validateAdminPage } from "../../utils/admin/adminAccountRules.js";

export const adminAccountsApi = {
  admins: (query, page, size, signal) =>
    get("/admins", signal, { query, page, size }).then(validateAdminPage),
  admin: (userId, signal) => get(`/admins/${id(userId)}`, signal),
  createAdmin: (body) =>
    axiosClient.post("/admins", body).then((response) => response.data),
  reissueAdmin: (userId) =>
    axiosClient
      .post(`/admins/${id(userId)}/temporary-password`)
      .then((response) => response.data),
};
