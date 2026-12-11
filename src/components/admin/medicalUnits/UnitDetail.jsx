// Điều phối UnitDetail: chỉ kết nối hook và giao diện.
import { useUnitDetail } from "../../../hooks/admin/useUnitDetail.js";
import { UnitDetailView } from "./UnitDetailView.jsx";
export function UnitDetail({ id, onChanged }) {
  const model = useUnitDetail({ id, onChanged });
  return <UnitDetailView {...model} />;
}
