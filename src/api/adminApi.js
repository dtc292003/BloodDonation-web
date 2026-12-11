import axiosClient from "./axiosClient.js";
import {
  asList,
  validId,
  documentKey,
  reasonValue,
  contentPayload,
} from "../utils/adminRules.js";
const id = (value) => {
  if (!validId(value)) throw new Error("ID không hợp lệ.");
  return String(value);
};
const get = (url, signal, params) =>
  axiosClient.get(url, { signal, params }).then((r) => r.data);
const list = (url, signal, params) => get(url, signal, params).then(asList);
const patch = (url, body) => axiosClient.patch(url, body).then((r) => r.data);
export const adminApi = {
  users: (signal) => list("/users", signal),
  user: (value, signal) => get(`/users/${id(value)}`, signal),
  userStatus: (value, action, reason) =>
    patch(`/users/${id(value)}/status`, {
      action,
      reason: reasonValue(reason),
    }),
  pendingUnits: (signal) => list("/medical-units/pending", signal),
  unit: (value, signal) => get(`/medical-units/${id(value)}`, signal),
  documents: (value, signal) =>
    list(`/medical-units/${id(value)}/documents`, signal),
  document: (doc) =>
    axiosClient
      .get(`/medical-units/documents/${documentKey(doc.fileUrl)}/file`, {
        responseType: "blob",
      })
      .then((r) => r.data),
  reviewUnit: (value, decision, reason) =>
    patch(`/medical-units/${id(value)}/approval`, {
      decision,
      reason: reasonValue(reason),
    }),
  pendingEvents: (signal) => list("/admin/donation-events/pending", signal),
  approveEvent: (value) => patch(`/admin/donation-events/${id(value)}/approve`),
  rejectEvent: (value, reason) =>
    patch(`/admin/donation-events/${id(value)}/reject`, {
      reason: reasonValue(reason),
    }),
  catalog: (signal) => list("/permissions/admin", signal),
  permissions: (value, signal) =>
    list(`/permissions/admins/${id(value)}`, signal),
  grant: (value, code) =>
    axiosClient.put(
      `/permissions/admins/${id(value)}/${encodeURIComponent(code)}`,
    ),
  revoke: (value, code) =>
    axiosClient.delete(
      `/permissions/admins/${id(value)}/${encodeURIComponent(code)}`,
    ),
  contents: (page, signal) =>
    list("/contents/manage", signal, { page, size: 20 }),
  content: (value, signal) => get(`/contents/manage/${id(value)}`, signal),
  createContent: (form) =>
    axiosClient.post("/contents", contentPayload(form)).then((r) => r.data),
  updateContent: (value, form) =>
    axiosClient
      .put(`/contents/${id(value)}`, contentPayload(form))
      .then((r) => r.data),
  publish: (value) => patch(`/contents/${id(value)}/publish`),
  hide: (value) => patch(`/contents/${id(value)}/hide`),
  notifications: (page, signal) =>
    list("/notifications", signal, { page, size: 20 }),
  unread: (signal) => get("/notifications/unread-count", signal),
  read: (value) => patch(`/notifications/${id(value)}/read`),
  readAll: () => patch("/notifications/read-all"),
};
