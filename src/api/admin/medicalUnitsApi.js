// API đơn vị y tế dành cho quản trị viên.
import axiosClient from "../axiosClient.js";
import { documentKey, reasonValue } from "../../utils/adminRules.js";
import { id, list, patch } from "../shared/managementHttp.js";
import { medicalUnitApi } from "../shared/medicalUnitApi.js";

export const medicalUnitsApi = {
  pendingUnits: (signal) => list("/medical-units/pending", signal),

  unit: medicalUnitApi.unit,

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
