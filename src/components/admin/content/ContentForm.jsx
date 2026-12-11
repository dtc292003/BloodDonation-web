// Khối giao diện ContentForm: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import { CONTENT_TYPES } from "../../../utils/adminRules.js";
import { Button } from "../../management/ui/Button.jsx";
import { inputClass } from "../../management/ui/formStyles.js";
export function ContentForm({ onClose, form, busy, error, change, submit }) {
  return (
    <form className="space-y-4" onSubmit={submit}>
      <label className="block text-sm font-medium">
        Tiêu đề
        <input
          required
          maxLength={150}
          className={`${inputClass} mt-1`}
          value={form.title}
          onChange={(e) => change("title", e.target.value)}
        />
      </label>
      <label className="block text-sm font-medium">
        Loại nội dung
        <select
          className={`${inputClass} mt-1`}
          value={form.contentType}
          onChange={(e) => change("contentType", e.target.value)}
        >
          {Object.entries(CONTENT_TYPES).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Nội dung
        <textarea
          required
          rows={12}
          maxLength={15000}
          className={`${inputClass} mt-1`}
          value={form.body}
          onChange={(e) => change("body", e.target.value)}
        />
      </label>
      <p className="text-right text-xs text-[#64748B]">
        {form.body.length}/15000 ký tự
      </p>
      {error && (
        <p role="alert" className="text-sm text-[#B4232D]">
          {error}
        </p>
      )}
      <div className="flex justify-end gap-2">
        <Button disabled={busy} onClick={onClose}>
          Hủy
        </Button>
        <Button
          primary
          type="submit"
          disabled={busy || !form.title.trim() || !form.body.trim()}
        >
          {busy ? "Đang lưu…" : "Lưu bản nháp"}
        </Button>
      </div>
    </form>
  );
}
