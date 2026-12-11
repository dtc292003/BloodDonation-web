import useFormSubmit from "../../../hooks/management/useFormSubmit.js";
import { Modal } from "./Modal.jsx";
import { Button } from "./Button.jsx";
export function FormDialog({
  title,
  children,
  onClose,
  onSave,
  submit = "Lưu thay đổi",
}) {
  const model = useFormSubmit(onSave, onClose);
  return (
    <Modal title={title} busy={model.busy} onClose={onClose}>
      <form onSubmit={model.submit} className="space-y-4">
        <fieldset disabled={model.busy} className="space-y-4">
          {children}
        </fieldset>
        {model.error && (
          <p role="alert" className="text-sm text-[#B4232D]">
            {model.error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button disabled={model.busy} onClick={onClose}>
            Hủy
          </Button>
          <Button primary type="submit" disabled={model.busy}>
            {model.busy ? "Đang xử lý…" : submit}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
