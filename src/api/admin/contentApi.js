import { contentApi as sharedContentApi } from "../shared/contentApi.js";
import { id, patch } from "../shared/managementHttp.js";
export const contentApi = {
  ...sharedContentApi,
  hide: (value) => patch(`/contents/${id(value)}/hide`),
};
