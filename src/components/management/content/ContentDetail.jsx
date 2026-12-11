// Điều phối ContentDetail: chỉ kết nối hook và giao diện.
import { useContentDetail } from "../../../hooks/management/useContentDetail.js";
import { ContentDetailView } from "./ContentDetailView.jsx";
export function ContentDetail({ id, onClose, onEdit }) {
  const model = useContentDetail({ id, onClose, onEdit });
  return <ContentDetailView {...model} />;
}
