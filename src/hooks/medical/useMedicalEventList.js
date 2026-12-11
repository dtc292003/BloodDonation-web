import { useState } from "react";
import { useNavigate } from "react-router";
import { donationEventApi } from "../../api/shared/donationEventApi.js";
import useManagementResource from "../../hooks/useManagementResource.js";
export default function useMedicalEventList() {
  const resource = useManagementResource(
    "medical:events",
    donationEventApi.events,
  );
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();
  return {
    resource,
    creating,
    setCreating,
    navigate,
  };
}
