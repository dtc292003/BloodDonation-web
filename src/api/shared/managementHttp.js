// Axios dùng chung: giữ interceptor refresh/logout và kiểm tra ID trước khi xây dựng URL.
import axiosClient from "../axiosClient.js";
import { asList, validId } from "../../utils/shared/managementRules.js";
export const id = (value) => {
  if (!validId(value)) {
    throw new Error("ID không hợp lệ.");
  }
  return String(value);
};
export const get = (url, signal, params) =>
  axiosClient.get(url, { signal, params }).then((r) => r.data);
export const list = (url, signal, params) =>
  get(url, signal, params).then(asList);
export const patch = (url, body) =>
  axiosClient.patch(url, body).then((r) => r.data);

export const post = (url, body) =>
  axiosClient.post(url, body).then((r) => r.data);
export const put = (url, body) =>
  axiosClient.put(url, body).then((r) => r.data);
