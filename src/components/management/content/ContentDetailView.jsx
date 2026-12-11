// Bố cục nội dung: ghép các thành phần, nhận dữ liệu từ hook.
import { Modal } from "../ui/Modal.jsx";
import { ContentPreview } from "./ContentPreview.jsx";
export function ContentDetailView({ onClose, onEdit, userId, role, r, c }) {
  return (
    <Modal title="Chi tiết nội dung" onClose={onClose}>
      <ContentPreview onEdit={onEdit} userId={userId} role={role} r={r} c={c} />
    </Modal>
  );
}
