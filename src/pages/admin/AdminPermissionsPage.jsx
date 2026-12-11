// Điều phối AdminPermissionsPage: chỉ kết nối hook và giao diện.
import { useAdminPermissions } from "../../hooks/admin/useAdminPermissions.js";
import { AdminPermissionsView } from "../../components/admin/permissions/AdminPermissionsView.jsx";
export default function AdminPermissionsPage() {
  const model = useAdminPermissions();
  return <AdminPermissionsView {...model} />;
}
