import { useState, useCallback } from "react";
import { useNavigate } from "react-router";
import { getDashboard } from "../../api/managementApi.js";
import { bloodRequestApi } from "../../api/shared/bloodRequestApi.js";
import useManagementResource from "../../hooks/useManagementResource.js";
import { defaultRange } from "../../utils/medical/medicalView.js";
export default function useBloodRequestList() {
  const resource = useManagementResource(
    "medical:requests",
    bloodRequestApi.requests,
  );
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();
  const loadUnit = useCallback(
    (signal) => getDashboard("MEDICAL", defaultRange(), signal),
    [],
  );
  const unit = useManagementResource("medical:unit-report", loadUnit);
  return {
    resource,
    creating,
    setCreating,
    navigate,
    unit,
  };
}
