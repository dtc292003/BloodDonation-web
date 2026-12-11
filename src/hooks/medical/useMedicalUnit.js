import { useCallback } from "react";
import useAuth from "../useAuth.js";
import useManagementResource from "../useManagementResource.js";
import { medicalUnitApi } from "../../api/shared/medicalUnitApi.js";
import { validateOwnMedicalUnit } from "../../utils/medical/medicalUnitRules.js";

export default function useMedicalUnit() {
  const { role, userId } = useAuth();
  const load = useCallback(
    async (signal) => {
      let data;
      try {
        data = await medicalUnitApi.me(signal);
      } catch (error) {
        if (error?.response?.status === 404)
          throw new Error(
            "Không tìm thấy hồ sơ đơn vị hoặc máy chủ chưa hỗ trợ chức năng này.",
            { cause: error },
          );
        throw error;
      }
      return validateOwnMedicalUnit(data, userId);
    },
    [userId],
  );
  return useManagementResource(
    role === "MEDICAL" && userId ? `medical:own-unit:${userId}` : null,
    load,
  );
}
