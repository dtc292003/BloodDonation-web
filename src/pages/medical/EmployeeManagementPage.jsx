import useEmployeeManagement from "../../hooks/medical/useEmployeeManagement.js";
import EmployeeManagementView from "../../components/medical/EmployeeManagementView.jsx";
export default function EmployeeManagementPage() {
  const model = useEmployeeManagement();
  return <EmployeeManagementView {...model} />;
}
