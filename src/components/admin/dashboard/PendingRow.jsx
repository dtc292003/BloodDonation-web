// Điều phối PendingRow: chỉ kết nối hook và giao diện.
import { usePendingRow } from "../../../hooks/admin/usePendingRow.js";
import { PendingRowView } from "./PendingRowView.jsx";
export function PendingRow({ label, path, load }) {
  const model = usePendingRow({ label, path, load });
  return <PendingRowView {...model} />;
}
