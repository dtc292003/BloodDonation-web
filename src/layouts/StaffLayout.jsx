import DashboardLayout from "./DashboardLayout";
export default function StaffLayout() {
  return <DashboardLayout title="Tác nghiệp y tế" menuItems={[{ label: "Tổng quan", path: "/staff" }]} />;
}
