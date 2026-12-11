// Giữ hợp đồng đã kiểm tra của bản ADMIN trước; định dạng lại để dễ bảo trì.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validId,
  userActions,
  unitActions,
  eventActions,
  contentActions,
  contentPayload,
  documentKey,
  reasonValue,
  canChangePermission,
  dateText,
  asList,
} from "./src/utils/adminRules.js";
import { roleNavigation } from "./src/constants/managementNavigation.js";
test("ID strict int32", () => {
  assert.equal(validId(42), true);
  for (const bad of [0, -1, "1/2", "3e2", "01", 2147483648]) {
    assert.equal(validId(bad), false);
  }
});
test("ADMIN cannot lock ADMIN or self", () => {
  assert.deepEqual(
    userActions({ userId: 2, roleName: "ADMIN", userStatus: "ACTIVE" }, 1),
    [],
  );
  assert.deepEqual(
    userActions({ userId: 1, roleName: "USER", userStatus: "ACTIVE" }, 1),
    [],
  );
});
test("lock active and unlock verified locked only", () => {
  const u = { userId: 2, roleName: "USER", emailVerified: true };
  assert.deepEqual(userActions({ ...u, userStatus: "ACTIVE" }, 1), ["LOCK"]);
  assert.deepEqual(userActions({ ...u, userStatus: "LOCKED" }, 1), ["UNLOCK"]);
  assert.deepEqual(
    userActions({ ...u, emailVerified: false, userStatus: "LOCKED" }, 1),
    [],
  );
  assert.deepEqual(userActions({ ...u, userStatus: "PENDING_EMAIL" }, 1), []);
});
test("unit approval distinct from operational status", () => {
  const u = { medicalUnitId: 3, medicalUnitStatus: "INACTIVE" };
  assert.deepEqual(
    unitActions({
      ...u,
      approvalStatus: "PENDING",
      userStatus: "PENDING_APPROVAL",
    }),
    ["APPROVE", "REJECT"],
  );
  assert.deepEqual(
    unitActions({
      ...u,
      approvalStatus: "PENDING",
      userStatus: "PENDING_EMAIL",
    }),
    [],
  );
  assert.deepEqual(
    unitActions({
      ...u,
      approvalStatus: "APPROVED",
      medicalUnitStatus: "ACTIVE",
    }),
    ["SUSPEND"],
  );
  assert.deepEqual(
    unitActions({
      ...u,
      approvalStatus: "APPROVED",
      medicalUnitStatus: "SUSPENDED",
    }),
    ["REACTIVATE"],
  );
});
test("event decisions only pending drafts", () => {
  assert.deepEqual(
    eventActions({ approvalStatus: "PENDING", eventStatus: "DRAFT" }),
    ["APPROVE", "REJECT"],
  );
  assert.deepEqual(
    eventActions({ approvalStatus: "APPROVED", eventStatus: "OPEN" }),
    [],
  );
});
test("content lifecycle no physical delete or restore", () => {
  assert.deepEqual(
    contentActions({ contentStatus: "DRAFT", creatorId: 7 }, 7),
    ["EDIT", "PUBLISH"],
  );
  assert.deepEqual(
    contentActions({ contentStatus: "DRAFT", creatorId: 8 }, 7),
    [],
  );
  assert.deepEqual(
    contentActions({ contentStatus: "PUBLISHED", creatorId: 8 }, 7),
    ["HIDE"],
  );
  assert.deepEqual(contentActions({ contentStatus: "HIDDEN" }), []);
});
test("write content DTO exact keys", () =>
  assert.deepEqual(
    contentPayload({ title: "  A ", body: "B", contentType: "NEWS", id: 7 }),
    { title: "A", body: "B", contentType: "NEWS" },
  ));
test("content validation", () => {
  assert.throws(() =>
    contentPayload({ title: " ", body: "x", contentType: "NEWS" }),
  );
  assert.throws(() =>
    contentPayload({
      title: "a",
      body: "x".repeat(15001),
      contentType: "NEWS",
    }),
  );
  assert.throws(() =>
    contentPayload({ title: "a", body: "b", contentType: "UNKNOWN" }),
  );
});
test("document key only trusted endpoint pattern", () => {
  assert.equal(
    documentKey(
      "/api/medical-units/documents/12345678-1234-1234-1234-123456789abc/file",
    ),
    "12345678-1234-1234-1234-123456789abc",
  );
  assert.throws(() => documentKey("https://example.test/file.pdf"));
});
test("reason required and trimmed", () => {
  assert.equal(reasonValue(" abc "), "abc");
  assert.throws(() => reasonValue(" "));
  assert.throws(() => reasonValue("x".repeat(2001)));
});
test("no self escalation or staff permission grant", () => {
  const own = ["ADMIN_MANAGE_ADMIN_PERMISSIONS", "ADMIN_MANAGE_USERS"];
  assert.equal(canChangePermission(1, 2, own, "ADMIN_MANAGE_USERS"), true);
  assert.equal(canChangePermission(1, 1, own, "ADMIN_MANAGE_USERS"), false);
  assert.equal(canChangePermission(1, 2, own, "ADMIN_VIEW_REPORTS"), false);
  assert.equal(canChangePermission(1, 2, own, "STAFF_CHECK_IN"), false);
});
test("admin navigation has only live permission-checked links", () => {
  const own = ["ADMIN_MANAGE_USERS", "ADMIN_REVIEW_EVENTS"];
  assert.deepEqual(
    roleNavigation("ADMIN", own).map((x) => x.path),
    ["", "/users", "/events"],
  );
});
test("date only not shifted; invalid list rejected", () => {
  assert.equal(dateText("2026-12-10"), "10/12/2026");
  assert.equal(dateText(null), "—");
  assert.throws(() => asList({}));
  assert.deepEqual(asList([]), []);
});
