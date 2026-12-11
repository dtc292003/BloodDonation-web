import { EmptyState } from "./feedback";
export default function DataTable({ columns, rows, rowKey, caption = "Danh sách dữ liệu", emptyTitle }) {
  if (!rows.length) return <EmptyState title={emptyTitle} />;
  return <div className="min-w-0 overflow-x-auto rounded-xl border border-[var(--bd-line,#E2E6EB)] bg-white" tabIndex={0} aria-label={caption}><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{caption}</caption><thead className="bg-[var(--bd-canvas,#F7F8FA)] text-[var(--bd-muted,#475569)]"><tr>{columns.map(c => <th key={c.key} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{c.label}</th>)}</tr></thead><tbody className="divide-y divide-[var(--bd-line,#E2E6EB)]">{rows.map(row => <tr key={rowKey(row)} className="hover:bg-[var(--bd-canvas,#F7F8FA)]">{columns.map(c => <td key={c.key} className="px-4 py-3 align-middle">{c.render ? c.render(row) : String(row[c.key] ?? "—")}</td>)}</tr>)}</tbody></table></div>;
}
