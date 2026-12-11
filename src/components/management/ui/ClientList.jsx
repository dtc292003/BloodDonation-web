import useClientList from "../../../hooks/management/useClientList.js";
import { LABELS } from "../../../utils/managementMetrics.js";
import { Table } from "./Table.jsx";
import { Pager } from "./Pager.jsx";
import { SearchField } from "./SearchField.jsx";
import { inputClass } from "./formStyles.js";
export function ClientList({
  rows,
  columns,
  rowKey,
  searchFields = [],
  filterKey,
  filters = [],
  searchLabel = "Tìm kiếm",
  empty = "Không có dữ liệu.",
}) {
  const m = useClientList(rows, searchFields, filterKey);
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <SearchField
          label={searchLabel}
          value={m.query}
          onChange={m.changeQuery}
        />
        {filters.length > 0 && (
          <label className="block text-xs font-medium text-slate-600">
            Trạng thái
            <select
              className={`${inputClass} mt-1 sm:w-52`}
              value={m.filter}
              onChange={(e) => m.changeFilter(e.target.value)}
            >
              <option value="">Tất cả trạng thái</option>
              {filters.map((v) => (
                <option key={v} value={v}>
                  {LABELS[v] ?? v}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <p className="text-xs text-slate-500">{m.total} bản ghi phù hợp</p>
      <Table
        columns={columns.map((c) => ({
          label: c.title,
          render: c.render ?? ((row) => row[c.key] ?? "—"),
        }))}
        rows={m.rows}
        rowKey={(row) => row[rowKey]}
        empty={empty}
      />
      <Pager page={m.page} onChange={m.setPage} hasNext={m.hasNext} />
    </section>
  );
}
