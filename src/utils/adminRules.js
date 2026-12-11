// Điểm xuất tương thích cho unit test và các module đã sử dụng adminRules.
export {
  CONTENT_TYPES,
  contentActions,
  contentPayload,
} from "./admin/contentRules.js";
export { ADMIN_LABELS, canChangePermission } from "./admin/permissionsRules.js";
export {
  validId,
  reasonValue,
  asList,
  dateText,
} from "./shared/managementRules.js";
export { userActions } from "./admin/usersRules.js";
export { unitActions, documentKey } from "./admin/medicalUnitsRules.js";
export { eventActions } from "./admin/eventsRules.js";
