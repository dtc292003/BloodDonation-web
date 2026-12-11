// Điều phối AdminUsersPage: chỉ kết nối hook và giao diện.
import { useAdminUsers } from "../../hooks/admin/useAdminUsers.js";
import { AdminUsersView } from "../../components/admin/users/AdminUsersView.jsx";
export default function AdminUsersPage() {
  const model = useAdminUsers();
  return <AdminUsersView {...model} />;
}
