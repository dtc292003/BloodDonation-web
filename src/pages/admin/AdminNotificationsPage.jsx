// Điều phối AdminNotificationsPage: chỉ kết nối hook và giao diện.
import { useAdminNotifications } from "../../hooks/admin/useAdminNotifications.js";
import { AdminNotificationsView } from "../../components/admin/notifications/AdminNotificationsView.jsx";
export default function AdminNotificationsPage() {
  const model = useAdminNotifications();
  return <AdminNotificationsView {...model} />;
}
