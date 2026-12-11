// Quản lý dữ liệu, trạng thái và thao tác nội dung. API xác nhận thành công trước khi tải lại danh sách.
import { useState } from "react";
import { contentApi } from "../../api/shared/contentApi.js";
import { getApiErrorMessage } from "../../utils/apiError.js";
export function useContentEditor({ item, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: item?.title ?? "",
    body: item?.body ?? "",
    contentType: item?.contentType ?? "NEWS",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const change = (key, value) => setForm((old) => ({ ...old, [key]: value }));
  // Cùng form cho tạo mới và sửa nháp; lỗi giữ nguyên nội dung đang nhập.
  async function submit(e) {
    e.preventDefault();
    if (busy) {
      return;
    }
    setBusy(true);
    setError("");
    try {
      if (item) {
        await contentApi.updateContent(item.contentId, form);
      } else {
        await contentApi.createContent(form);
      }
      onSaved();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  return { item, onClose, form, busy, error, change, submit };
}
