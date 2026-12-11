// Điều phối UserDetail: chỉ kết nối hook và giao diện.
import { useUserDetail } from "../../../hooks/admin/useUserDetail.js";
import { UserDetailView } from "./UserDetailView.jsx";
export function UserDetail({ id, onClose }) {
  const model = useUserDetail({ id, onClose });
  return <UserDetailView {...model} />;
}
