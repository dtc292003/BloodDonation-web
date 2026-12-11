// Giữ façade API cho code hiện có; chi tiết request nằm ở adapter từng nghiệp vụ.
import { usersApi } from "./admin/usersApi.js";
import { medicalUnitsApi } from "./admin/medicalUnitsApi.js";
import { eventsApi } from "./admin/eventsApi.js";
import { permissionsApi } from "./admin/permissionsApi.js";
import { contentApi } from "./admin/contentApi.js";
import { notificationsApi } from "./admin/notificationsApi.js";
export const adminApi = {
  ...usersApi,
  ...medicalUnitsApi,
  ...eventsApi,
  ...permissionsApi,
  ...contentApi,
  ...notificationsApi,
};
