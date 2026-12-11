import axiosClient from "./axiosClient.js";
import { notificationsApi } from "./shared/notificationApi.js";
export async function getDashboard(role, period, signal) {
  if (!["ADMIN", "MEDICAL"].includes(role))
    throw new Error("Role không hỗ trợ báo cáo.");
  const { data } = await axiosClient.get(
    `/reports/${role.toLowerCase()}/dashboard`,
    { params: period, signal },
  );
  if (data?.scope !== role || !data.period)
    throw new Error("Dữ liệu báo cáo không hợp lệ.");
  return data;
}
export const getQueue = (path, signal) =>
  axiosClient.get(path, { signal }).then((r) => r.data);
export const getUnreadCount = notificationsApi.unread;
