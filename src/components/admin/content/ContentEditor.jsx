// Điều phối ContentEditor: chỉ kết nối hook và giao diện.
import { useContentEditor } from "../../../hooks/admin/useContentEditor.js";
import { ContentEditorView } from "./ContentEditorView.jsx";
export function ContentEditor({ item, onClose, onSaved }) {
  const model = useContentEditor({ item, onClose, onSaved });
  return <ContentEditorView {...model} />;
}
