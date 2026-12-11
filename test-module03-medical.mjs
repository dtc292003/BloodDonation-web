import assert from "node:assert/strict";
import { test } from "node:test";
import {
  staffCodes,
  staffInvitePayload,
  canReissue,
  eventPayload,
  slotPayload,
  requestPayload,
  canRespond,
  canCancelMatch,
} from "./src/utils/medical/medicalRules.js";
import { contentActions } from "./src/utils/shared/contentRules.js";
import { roleNavigation } from "./src/constants/managementNavigation.js";
const code = "STAFF_CHECK_IN";
test("MEDICAL cấp đúng quyền STAFF, không cấp ADMIN", () => {
  assert.deepEqual(staffCodes([code]), [code]);
  assert.throws(() => staffCodes(["ADMIN_MANAGE_USERS"]));
  assert.throws(() => staffCodes([code, code]));
});
test("email nhân viên chuẩn hóa, DTO chỉ gồm email và quyền", () =>
  assert.deepEqual(
    staffInvitePayload({
      email: " A@B.vn ",
      permissionCodes: [code],
      role: "ADMIN",
    }),
    { email: "a@b.vn", permissionCodes: [code] },
  ));
test("không cấp lại mật khẩu cho nhân sự đình chỉ", () =>
  assert.equal(
    canReissue({ employmentStatus: "SUSPENDED", userStatus: "ACTIVE" }),
    false,
  ));
const e = {
  eventName: " Hiến máu ",
  donationType: "WHOLE_BLOOD",
  startDateTime: "2027-01-02T08:00",
  endDateTime: "2027-01-02T12:00",
  registrationDeadline: "2027-01-01T18:00",
};
test("sự kiện đúng thời gian và tên được chuẩn hóa", () => {
  assert.equal(eventPayload(e).eventName, "Hiến máu");
  assert.throws(() => eventPayload({ ...e, endDateTime: e.startDateTime }));
  assert.throws(() =>
    eventPayload({ ...e, registrationDeadline: "2027-02-01T08:00" }),
  );
});
test("khung giờ nằm trong sự kiện và sức chứa nguyên dương", () => {
  const v = {
    locationId: "2",
    capacity: "10",
    startAt: e.startDateTime,
    endAt: e.endDateTime,
  };
  assert.equal(slotPayload(v, e).capacity, 10);
  assert.throws(() => slotPayload({ ...v, capacity: 0 }, e));
  assert.throws(() => slotPayload({ ...v, endAt: "2027-01-02T13:00" }, e));
});
const req = {
  citizenId: "5",
  requiredDonors: "2",
  requestedBloodType: "A+",
  donationType: "WHOLE_BLOOD",
  priorityLevel: "NORMAL",
  neededTime: "2099-01-01T10:00",
  reason: "Cần hỗ trợ",
  contactName: "A",
  contactPhone: "0900000000",
  consent: "on",
};
test("yêu cầu máu có ủy quyền và đơn vị hợp lệ, không gửi consent thừa", () => {
  const out = requestPayload(req, 3);
  assert.equal(out.beneficiaryConsent, true);
  assert.equal(out.medicalUnitId, 3);
  assert.equal(out.citizenId, 5);
  assert.equal("consent" in out, false);
  assert.throws(() => requestPayload({ ...req, consent: "" }, 3));
  assert.throws(() => requestPayload({ ...req, donationType: "PLASMA" }, 3));
});
test("chỉ phản hồi ứng tuyển đang chờ, không phản hồi lời mời của mình", () => {
  assert.equal(
    canRespond({ matchType: "APPLICATION", matchStatus: "PENDING" }),
    true,
  );
  assert.equal(
    canRespond({ matchType: "INVITATION", matchStatus: "PENDING" }),
    false,
  );
  assert.equal(canCancelMatch({ matchStatus: "COMPLETED" }), false);
});
test("MEDICAL chỉ sửa và công bố bài nháp của mình, không ẩn bài", () => {
  assert.deepEqual(
    contentActions({ contentStatus: "DRAFT", creatorId: 1 }, 1, "MEDICAL"),
    ["EDIT", "PUBLISH"],
  );
  assert.deepEqual(
    contentActions({ contentStatus: "DRAFT", creatorId: 2 }, 1, "MEDICAL"),
    [],
  );
  assert.deepEqual(
    contentActions({ contentStatus: "PUBLISHED" }, 1, "MEDICAL"),
    [],
  );
  assert.deepEqual(contentActions({ contentStatus: "PUBLISHED" }, 1, "ADMIN"), [
    "HIDE",
  ]);
});
test("6 mục Sidebar MEDICAL đều có route, không thêm quyền", () => {
  const items = roleNavigation("MEDICAL", []);
  assert.equal(items.length, 6);
  assert.ok(!items.some((x) => x.path === "/unit"));
  assert.ok(items.every((x) => x.path !== null && x.permissions.length === 0));
});
