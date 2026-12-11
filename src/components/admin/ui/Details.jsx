// Thành phần UI dùng chung, không chứa nghiệp vụ riêng của màn hình.
export function Details({ fields }) {
  return (
    <dl className="divide-y divide-[#E2E6EB]">
      {fields.map(([label, value]) => (
        <div
          key={label}
          className="grid gap-1 py-3 text-sm sm:grid-cols-[160px_1fr] sm:gap-4"
        >
          <dt className="text-[#64748B]">{label}</dt>
          <dd className="min-w-0 whitespace-pre-wrap wrap-break-word text-[#263445]">
            {value ?? "—"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
