// API nội dung: chỉ sử dụng endpoint đã có; không tự cấp quyền hoặc cập nhật dữ liệu giả.
import axiosClient from "../axiosClient.js";
import { contentPayload } from "../../utils/adminRules.js";
import { id, get, list, patch } from "./adminHttp.js";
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
  hide: (value) => patch(`/contents/${id(value)}/hide`),
};
