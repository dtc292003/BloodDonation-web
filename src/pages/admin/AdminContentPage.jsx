// Điều phối AdminContentPage: chỉ kết nối hook và giao diện.
import { useAdminContent } from "../../hooks/admin/useAdminContent.js";
import { AdminContentView } from "../../components/admin/content/AdminContentView.jsx";
export default function AdminContentPage() {
  const model = useAdminContent();
  return <AdminContentView {...model} />;
}
