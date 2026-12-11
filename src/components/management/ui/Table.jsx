// Bảng nghiệp vụ có vùng cuộn ngang và empty state.
export function Table({
  columns,
  rows,
  rowKey,
  empty = "Không có dữ liệu phù hợp.",
}) {
  return (
    <div className="overflow-x-auto rounded-sm border border-[#E2E6EB] bg-white">
      <table className="w-full min-w-155 text-left text-sm">
        <thead className="border-b border-[#E2E6EB] bg-[#F7F8FA] text-xs font-medium text-[#475569]">
          <tr>
            {columns.map((c) => (
              <th key={c.label} scope="col" className="px-4 py-3 font-medium">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E6EB]">
          {rows.length ? (
            rows.map((row) => (
              <tr
                key={rowKey(row)}
                className="transition-colors duration-150 hover:bg-[#F1F4F8] motion-reduce:transition-none"
              >
                {columns.map((c) => (
                  <td
                    key={c.label}
                    className="max-w-90 wrap-break-word px-4 py-3 align-middle"
                  >
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-10 text-center text-[#64748B]"
              >
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
