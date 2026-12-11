import { STAFF_PERMISSIONS } from "../../constants/permissions.js";
import { validId } from "../shared/managementRules.js";
export function staffCodes(codes) {
  if (
    !Array.isArray(codes) ||
    codes.length > 8 ||
    new Set(codes).size !== codes.length ||
    codes.some((c) => !STAFF_PERMISSIONS.includes(c))
  )
    throw new Error("Quyền nhân viên không hợp lệ.");
  return [...codes];
}
export function staffInvitePayload(form) {
  const email = String(form.email ?? "")
    .trim()
    .toLowerCase();
  if (
    email.length > 255 ||
    !/^\S+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.split("@").length !== 2
  )
    throw new Error("Email không hợp lệ.");
  return { email, permissionCodes: staffCodes(form.permissionCodes) };
}
export const canReissue = (row) =>
  row?.employmentStatus === "ACTIVE" &&
  ["ACTIVE", "PENDING_EMAIL"].includes(row.userStatus);
const text = (v, max, label) => {
  const s = String(v ?? "").trim();
  if (!s || s.length > max) throw new Error(`${label} không hợp lệ.`);
  return s;
};
const date = (v) =>
  typeof v === "string" &&
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v) &&
  Number.isFinite(Date.parse(v + "+07:00")) &&
  new Date(v + "Z").toISOString().slice(0, 16) === v;
export function eventPayload(v) {
  if (
    ![v.startDateTime, v.endDateTime, v.registrationDeadline].every(date) ||
    !(
      v.registrationDeadline <= v.startDateTime &&
      v.startDateTime < v.endDateTime
    )
  )
    throw new Error(
      "Hạn đăng ký phải trước hoặc bằng giờ bắt đầu; kết thúc phải sau bắt đầu.",
    );
  if (!["WHOLE_BLOOD", "PLATELETS"].includes(v.donationType))
    throw new Error("Loại hiến chưa được hỗ trợ.");
  const bannerUrl = String(v.bannerUrl ?? "").trim();
  if (bannerUrl && (bannerUrl.length > 500 || !/^https?:\/\//i.test(bannerUrl)))
    throw new Error("Đường dẫn ảnh phải là HTTP/HTTPS hợp lệ.");
  return {
    eventName: text(v.eventName, 200, "Tên sự kiện"),
    description: String(v.description ?? "").trim(),
    donationType: v.donationType,
    startDateTime: v.startDateTime,
    endDateTime: v.endDateTime,
    registrationDeadline: v.registrationDeadline,
    bannerUrl: bannerUrl || null,
  };
}
export function slotPayload(v, event) {
  if (
    !validId(v.locationId) ||
    !validId(v.capacity) ||
    !date(v.startAt) ||
    !date(v.endAt) ||
    v.startAt >= v.endAt
  )
    throw new Error("Địa điểm, sức chứa hoặc thời gian không hợp lệ.");
  if (
    event &&
    (v.startAt < event.startDateTime.slice(0, 16) ||
      v.endAt > event.endDateTime.slice(0, 16))
  )
    throw new Error("Khung giờ phải nằm trong thời gian sự kiện.");
  return {
    locationId: Number(v.locationId),
    capacity: Number(v.capacity),
    startAt: v.startAt,
    endAt: v.endAt,
  };
}
export function requestPayload(v, unitId) {
  if (
    !validId(v.citizenId) ||
    !validId(unitId) ||
    !validId(v.requiredDonors) ||
    v.consent !== "on"
  )
    throw new Error(
      "Kiểm tra hồ sơ công dân, số người cần và xác nhận ủy quyền.",
    );
  if (
    !["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"].includes(
      v.requestedBloodType,
    ) ||
    !["WHOLE_BLOOD", "PLATELETS"].includes(v.donationType) ||
    !["NORMAL", "URGENT", "EMERGENCY"].includes(v.priorityLevel) ||
    !date(v.neededTime) ||
    Date.parse(v.neededTime + "+07:00") <= Date.now()
  )
    throw new Error(
      "Kiểm tra nhóm máu, loại hiến, mức ưu tiên và thời hạn cần máu.",
    );
  return {
    citizenId: Number(v.citizenId),
    medicalUnitId: Number(unitId),
    requestedBloodType: v.requestedBloodType,
    donationType: v.donationType,
    priorityLevel: v.priorityLevel,
    neededTime: v.neededTime,
    reason: text(v.reason, 2000, "Lý do"),
    contactName: text(v.contactName, 150, "Tên liên hệ"),
    contactPhone: text(v.contactPhone, 20, "Điện thoại liên hệ"),
    requiredDonors: Number(v.requiredDonors),
    beneficiaryConsent: true,
  };
}
export const canRespond = (match) =>
  match.matchType === "APPLICATION" && match.matchStatus === "PENDING";
export const canCancelMatch = (match) =>
  ["PENDING", "ACCEPTED"].includes(match.matchStatus);
