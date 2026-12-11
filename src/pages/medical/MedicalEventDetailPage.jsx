import useMedicalEventDetail from "../../hooks/medical/useMedicalEventDetail.js";
import MedicalEventDetailView from "../../components/medical/MedicalEventDetailView.jsx";
export default function MedicalEventDetailPage() {
  const model = useMedicalEventDetail();
  return <MedicalEventDetailView {...model} />;
}
