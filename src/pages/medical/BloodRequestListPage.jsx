import useBloodRequestList from "../../hooks/medical/useBloodRequestList.js";
import BloodRequestListView from "../../components/medical/BloodRequestListView.jsx";
export default function BloodRequestListPage() {
  const model = useBloodRequestList();
  return <BloodRequestListView {...model} />;
}
