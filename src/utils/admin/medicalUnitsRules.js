// Quy tắc nghiệp vụ đơn vị y tế: hỗ trợ UI, không thay thế kiểm tra quyền và trạng thái tại Backend.
import { validId } from "../shared/managementRules.js";
// ApprovalStatus và MedicalUnitStatus là hai vòng đời độc lập.
export function unitActions(unit) {
  if (!unit || !validId(unit.medicalUnitId)) {
    return [];
  }
  if (
    unit.approvalStatus === "PENDING" &&
    unit.medicalUnitStatus === "INACTIVE" &&
    unit.userStatus === "PENDING_APPROVAL"
  ) {
    return ["APPROVE", "REJECT"];
  }
  if (unit.approvalStatus !== "APPROVED") {
    return [];
  }
  if (unit.medicalUnitStatus === "ACTIVE") {
    return ["SUSPEND"];
  }
  if (unit.medicalUnitStatus === "SUSPENDED") {
    return ["REACTIVATE"];
  }
  return [];
}
// Chỉ lấy UUID để gọi endpoint tin cậy, không dùng fileUrl làm URL tải trực tiếp.
export function documentKey(fileUrl) {
  const match = String(fileUrl ?? "").match(
    /(?:^|\/)documents\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/file\/?$/i,
  );
  if (!match) {
    throw new Error(
      "Đường dẫn giấy tờ không đúng định dạng tải tệp của hệ thống.",
    );
  }
  return match[1];
}
