// Giữ façade API cho code hiện có; chi tiết request nằm ở adapter từng nghiệp vụ.
import { usersApi } from "./usersApi.js";
import { medicalUnitsApi } from "./medicalUnitsApi.js";
import { eventsApi } from "./eventsApi.js";
import { permissionsApi } from "./permissionsApi.js";
import { contentApi } from "./contentApi.js";
import { notificationsApi } from "../shared/notificationApi.js";
export const adminApi = {
  ...usersApi,
  ...medicalUnitsApi,
  ...eventsApi,
  ...permissionsApi,
  ...contentApi,
  ...notificationsApi,
};
