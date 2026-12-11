import { id, get, list, post, patch } from "./managementHttp.js";
export const donationEventApi = {
  events: (signal) => list("/donation_events/my-events", signal),
  event: (value, signal) => get(`/donation_events/${id(value)}`, signal),
  createEvent: (body) => post("/donation_events", body),
  updateEvent: (value, body) => patch(`/donation_events/${id(value)}`, body),
  cancelEvent: (value) => patch(`/donation_events/${id(value)}/cancel`),
};
