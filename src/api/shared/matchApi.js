import { id, post, patch } from "./managementHttp.js";
import { reasonValue } from "../../utils/shared/managementRules.js";
export const matchApi = {
  inviteDonor: (value, body) =>
    post(`/blood-requests/${id(value)}/invitations`, body),
  respondMatch: (value, body) =>
    patch(`/matches/${id(value)}/respond`, {
      accept: body.accept,
      reason: body.accept ? undefined : reasonValue(body.reason),
    }),
  cancelMatch: (value, reason) =>
    patch(`/matches/${id(value)}/cancel`, { reason: reasonValue(reason) }),
};
