import { useState } from "react";
import useManagementResource from "../useManagementResource.js";
import { adminApi } from "../../api/admin/adminApi.js";
import { matchesText } from "../../utils/shared/searchText.js";

// Endpoint hiện tại chỉ trả hồ sơ chờ duyệt; không gọi endpoint danh sách chưa tồn tại.
export function useAdminMedicalUnits() {
  const r = useManagementResource("pending-units", adminApi.pendingUnits);
  const [query, setQuery] = useState("");
  const [id, setId] = useState(null);
  const rows = (r.data ?? []).filter((unit) =>
    matchesText(query, unit.medicalUnitName, unit.email),
  );
  return { r, rows, query, setQuery, id, setId };
}
