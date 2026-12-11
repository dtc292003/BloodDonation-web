// API đơn vị y tế: chỉ sử dụng endpoint đã có; không tự cấp quyền hoặc cập nhật dữ liệu giả.
import axiosClient from "../axiosClient.js";
import { documentKey, reasonValue } from "../../utils/adminRules.js";
import { id, get, list, patch } from "../shared/managementHttp.js";
export const medicalUnitsApi = {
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
};
