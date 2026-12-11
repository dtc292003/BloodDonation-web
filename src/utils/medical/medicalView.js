import { LABELS, formatNumber, defaultPeriod } from "../managementMetrics.js";
export {
  asList as array,
  dateText as dateTime,
} from "../shared/managementRules.js";
export { matchesText } from "../shared/searchText.js";
export { eventPayload, canRespond, canCancelMatch } from "./medicalRules.js";
export const label = (value) => LABELS[value] ?? value ?? "—";
export const number = formatNumber;
export const defaultRange = defaultPeriod;
export const localInput = (value) => (value ? String(value).slice(0, 16) : "");
