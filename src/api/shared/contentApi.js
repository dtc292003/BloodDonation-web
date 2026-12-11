// API bài viết dùng chung ADMIN/MEDICAL. Kiểm duyệt ẩn bài chỉ thuộc ADMIN.
import axiosClient from "../axiosClient.js";
import { contentPayload } from "../../utils/shared/contentRules.js";
import { id, get, list, patch } from "./managementHttp.js";
export const contentApi = {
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
};
