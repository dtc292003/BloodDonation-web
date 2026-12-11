import { id, list, post, patch } from "./managementHttp.js";
export const eventTimeSlotApi = {
  slots: (value, signal) =>
    list(`/event-time-slots/event/${id(value)}`, signal),
  createSlot: (body) => post("/event-time-slots", body),
  updateSlot: (value, body) => patch(`/event-time-slots/${id(value)}`, body),
  setSlotOpen: (value, open) =>
    patch(`/event-time-slots/${id(value)}/${open ? "open" : "close"}`),
};
