import { useState } from "react";
import { matchesText } from "../../utils/shared/searchText.js";
export default function useClientList(
  rows,
  searchFields,
  filterKey,
  size = 10,
) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const filtered = rows.filter(
    (row) =>
      (!filter || row[filterKey] === filter) &&
      matchesText(query, ...searchFields.map((k) => row[k])),
  );
  const current = Math.min(
    page,
    Math.max(0, Math.ceil(filtered.length / size) - 1),
  );
  return {
    query,
    filter,
    page: current,
    rows: filtered.slice(current * size, (current + 1) * size),
    total: filtered.length,
    hasNext: (current + 1) * size < filtered.length,
    setPage,
    changeQuery: (v) => {
      setQuery(v);
      setPage(0);
    },
    changeFilter: (v) => {
      setFilter(v);
      setPage(0);
    },
  };
}
