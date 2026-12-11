// Bộ lọc ngày duy nhất; không lặp khoảng ngày ở các biểu đồ.
import { Button } from "../../management/ui/Button.jsx";
import { inputClass } from "../../management/ui/formStyles.js";

export function ReportPeriodFilter({ draft, setDraft, validation, apply }) {
  return (
    <form
      className="flex flex-wrap items-end gap-3 border border-slate-200 bg-white px-4 py-3"
      onSubmit={apply}
    >
      <label className="text-xs font-medium">
        Từ ngày
        <input
          type="date"
          required
          className={`${inputClass} mt-1`}
          value={draft.from}
          onChange={(e) => setDraft({ ...draft, from: e.target.value })}
        />
      </label>
      <label className="text-xs font-medium">
        Đến ngày
        <input
          type="date"
          required
          className={`${inputClass} mt-1`}
          value={draft.to}
          onChange={(e) => setDraft({ ...draft, to: e.target.value })}
        />
      </label>
      <Button primary type="submit">
        Áp dụng
      </Button>
      {validation && (
        <p role="alert" className="w-full text-sm text-[#B4232D]">
          {validation}
        </p>
      )}
    </form>
  );
}
