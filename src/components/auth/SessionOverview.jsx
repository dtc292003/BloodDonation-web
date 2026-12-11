import { Link } from "react-router";
import useAuth from "../../hooks/useAuth";
import { getRoleLabel, getRolePath, ROLES } from "../../constants/roles";
import PageHeader from "../ui/PageHeader";
import Section from "../ui/Section";
import Icon from "../ui/Icon";
import { MANAGEMENT_NAV } from "../../constants/navigation";

const workspace = {
  [ROLES.ADMIN]: "Quản trị hệ thống",
  [ROLES.MEDICAL]: "Quản lý đơn vị y tế",
  [ROLES.STAFF]: "Tác nghiệp y tế",
};
export default function SessionOverview() {
  const { fullName, email, role, permissions } = useAuth();
  const account = getRolePath(role);
  const granted = MANAGEMENT_NAV[role]?.filter(item => item.required.length && item.required.every(code => permissions.includes(code))) || [];
  return <section className="space-y-6">
    <PageHeader title={workspace[role] || "Tổng quan"} description={`Xin chào, ${fullName || email}. Đây là không gian làm việc của bạn.`}/>
    <div className="grid gap-4 sm:grid-cols-2">
      <article className="rounded-xl border border-(--bd-line,#E2E6EB) bg-white p-5 sm:p-6"><div className="flex items-center gap-3 text-[var(--bd-muted,#475569)]"><Icon name="badge"/><h2 className="text-sm font-medium">Vai trò tài khoản</h2></div><p className="mt-4 bd-wrap text-xl font-semibold">{getRoleLabel(role)}</p></article>
      <article className="rounded-xl border border-(--bd-line,#E2E6EB) bg-white p-5 sm:p-6"><div className="flex items-center gap-3 text-[var(--bd-muted,#475569)]"><Icon name="shield"/><h2 className="text-sm font-medium">Quyền cấp trực tiếp</h2></div><p className="mt-4 text-xl font-semibold tabular-nums">{permissions.length}</p></article>
    </div>
    <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <Section title="Thông tin tài khoản"><dl className="divide-y divide-(--bd-line,#E2E6EB) text-sm">{[["Họ và tên",fullName || "Chưa cập nhật"],["Email đăng nhập",email]].map(([label,value]) => <div key={label} className="grid gap-1 py-3 sm:grid-cols-[140px_minmax(0,1fr)]"><dt className="text-[var(--bd-muted,#475569)]">{label}</dt><dd className="bd-wrap font-medium">{value}</dd></div>)}</dl><Link to={`${account}/profile`} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--bd-control-line,#CBD5E1)] px-4 text-sm font-semibold hover:border-[var(--bd-primary,#B4232D)] hover:text-[var(--bd-primary,#B4232D)]">Mở hồ sơ cá nhân<Icon name="arrow_forward"/></Link></Section>
      <Section title="Quyền nghiệp vụ"><p className="text-sm leading-6 text-(--bd-muted,#475569)">Thông tin quyền hiện tại của tài khoản, không phải danh sách chức năng đã triển khai.</p>{role === ROLES.MEDICAL ? <p className="text-sm leading-6">Quyền quản lý đơn vị được xác định theo vai trò MEDICAL.</p> : granted.length ? <ul className="divide-y divide-[var(--bd-line,#E2E6EB)]">{granted.map(item => <li key={item.path} className="flex items-center gap-2 py-2 text-sm"><Icon name={item.icon}/>{item.label}</li>)}</ul> : <p className="text-sm text-[var(--bd-muted,#475569)]">Chưa có quyền nghiệp vụ được cấp trực tiếp.</p>}</Section>
    </div>
  </section>;
}
