import useMedicalEventList from "../../hooks/medical/useMedicalEventList.js";
import MedicalEventListView from "../../components/medical/MedicalEventListView.jsx";
export default function MedicalEventListPage() {
  const model = useMedicalEventList();
  return <MedicalEventListView {...model} />;
}
