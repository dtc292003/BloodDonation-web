// Ô tìm kiếm chung, dùng nhãn thật thay cho chỉ dẫn kỹ thuật.
export function SearchField({
  value,
  onChange,
  label = "Tìm theo tên hoặc email",
}) {
  return (
    <label className="block w-full max-w-md text-xs font-medium text-slate-600">
      {label}
      <div className="mt-1 flex items-center gap-2 rounded border border-slate-300 bg-white px-3 focus-within:border-[#B4232D]">
        <span
          aria-hidden="true"
          className="material-symbols-outlined text-xl text-slate-500"
        >
          search
        </span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={label}
          className="min-h-10 min-w-0 flex-1 bg-transparent text-sm outline-none"
        />
      </div>
    </label>
  );
}
