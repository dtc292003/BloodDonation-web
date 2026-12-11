// Bố cục nội dung: ghép các thành phần, nhận dữ liệu từ hook.
import { Modal } from "../../management/ui/Modal.jsx";
import { ContentForm } from "./ContentForm.jsx";
export function ContentEditorView({
  item,
  onClose,
  form,
  busy,
  error,
  change,
  submit,
}) {
  return (
    <Modal
      title={item ? "Chỉnh sửa bản nháp" : "Tạo bài viết"}
      busy={busy}
      onClose={onClose}
    >
      <ContentForm
        onClose={onClose}
        form={form}
        busy={busy}
        error={error}
        change={change}
        submit={submit}
      />
    </Modal>
  );
}
