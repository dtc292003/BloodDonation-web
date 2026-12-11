// Điều phối AdminEventsPage: chỉ kết nối hook và giao diện.
import { useAdminEvents } from "../../hooks/admin/useAdminEvents.js";
import { AdminEventsView } from "../../components/admin/events/AdminEventsView.jsx";
export default function AdminEventsPage() {
  const model = useAdminEvents();
  return <AdminEventsView {...model} />;
}
