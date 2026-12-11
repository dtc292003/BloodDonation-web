import { list } from "./managementHttp.js";
export const donationLocationApi = {
  locations: (signal) => list("/donation-locations", signal),
};
