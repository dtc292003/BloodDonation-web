import { id, get, list, post, put, patch } from "../shared/managementHttp.js";
import {
  staffCodes,
  staffInvitePayload,
} from "../../utils/medical/medicalRules.js";
export const employeeApi = {
  employees: (signal) => list("/employees", signal),
  employee: (value, signal) => get(`/employees/${id(value)}`, signal),
  inviteStaff: (body) => post("/employees", staffInvitePayload(body)),
  updateEmployee: (value, body) => put(`/employees/${id(value)}`, body),
  employeeStatus: (value, employmentStatus) =>
    patch(`/employees/${id(value)}/status`, { employmentStatus }),
  permissions: (signal) => list("/permissions/staff", signal),
  employeePermissions: (value, signal) =>
    list(`/employees/${id(value)}/permissions`, signal),
  setEmployeePermissions: (value, codes) =>
    put(`/employees/${id(value)}/permissions`, {
      permissionCodes: staffCodes(codes),
    }),
  temporaryPassword: (value) =>
    post(`/employees/${id(value)}/temporary-password`),
};
