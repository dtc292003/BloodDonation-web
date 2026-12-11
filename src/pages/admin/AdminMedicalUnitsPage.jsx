// Điều phối AdminMedicalUnitsPage: chỉ kết nối hook và giao diện.
import { useAdminMedicalUnits } from "../../hooks/admin/useAdminMedicalUnits.js";
import { AdminMedicalUnitsView } from "../../components/admin/medicalUnits/AdminMedicalUnitsView.jsx";
export default function AdminMedicalUnitsPage() {
  const model = useAdminMedicalUnits();
  return <AdminMedicalUnitsView {...model} />;
}
