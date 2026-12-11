import useBloodRequestDetail from "../../hooks/medical/useBloodRequestDetail.js";
import BloodRequestDetailView from "../../components/medical/BloodRequestDetailView.jsx";
export default function BloodRequestDetailPage() {
  const model = useBloodRequestDetail();
  return <BloodRequestDetailView {...model} />;
}
