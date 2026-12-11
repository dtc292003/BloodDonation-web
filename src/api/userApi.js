import axiosClient from "./axiosClient.js";
export const getUser = (id) =>
  axiosClient.get(`/users/${id}`).then((r) => r.data);
export const updateUser = (id, payload) =>
  axiosClient.put(`/users/${id}`, payload).then((r) => r.data);
