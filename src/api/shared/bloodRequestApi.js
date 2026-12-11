import { id, get, list, post, patch } from "./managementHttp.js";
import { reasonValue } from "../../utils/shared/managementRules.js";
export const bloodRequestApi = {
  requests: (signal) => list("/blood-requests/me", signal),
  request: (value, signal) => get(`/blood-requests/${id(value)}`, signal),
  createRequest: (body) => post("/blood-requests", body),
  closeRequest: (value, reason) =>
    patch(`/blood-requests/${id(value)}/close`, {
      reason: reasonValue(reason),
    }),
  candidates: (value, signal) =>
    list(`/blood-requests/${id(value)}/candidates`, signal),
  matches: (value, signal) =>
    list(`/blood-requests/${id(value)}/matches`, signal),
};
