// Điều phối AdminDashboard: chỉ kết nối hook và giao diện.
import { useAdminDashboard } from "../../hooks/admin/useAdminDashboard.js";
import { AdminDashboardView } from "../../components/admin/dashboard/AdminDashboardView.jsx";
export default function AdminDashboard({ detailed = false }) {
  const model = useAdminDashboard({ detailed });
  return <AdminDashboardView {...model} />;
}
