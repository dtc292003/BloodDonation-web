// Điều phối NotificationsPage: chỉ kết nối hook và giao diện.
import { useNotifications } from "../../hooks/management/useNotifications.js";
import { NotificationsView } from "../../components/management/notifications/NotificationsView.jsx";
export default function NotificationsPage() {
  const model = useNotifications();
  return <NotificationsView {...model} />;
}
