import { formatNumber } from "../../utils/managementMetrics.js";
export const Icon = ({ name, className = "" }) => <span aria-hidden="true" className={`material-symbols-outlined leading-none ${className}`}>{name}</span>;
export const Panel = ({ children, className = "" }) => <section className={`min-w-0 rounded-xl border border-[#E2E6EB] bg-white p-5 ${className}`}>{children}</section>;
export function PageHeading({ title, description, children }) {
  return <div className="flex flex-wrap items-start justify-between gap-4"><div><h1 className="text-2xl font-bold tracking-tight text-[#263445] md:text-[28px]">{title}</h1><p className="mt-2 text-sm leading-6 text-[#64748B]">{description}</p></div>{children}</div>;
}
export function Metric({ label, value, note, icon }) {
  return <Panel><div className="flex items-start justify-between gap-2"><p className="text-sm font-medium text-[#475569]">{label}</p><span className="rounded-lg bg-[#FBEDEF] p-2 text-[#B4232D]"><Icon name={icon} className="text-[20px]" /></span></div><p className="mt-3 text-[30px] font-semibold tabular-nums tracking-tight text-[#263445]">{formatNumber(value)}</p><p className="mt-1 text-xs leading-5 text-[#64748B]">{note}</p></Panel>;
}
export function ResourceState({ loading, error, retry, children }) {
  if (loading) return <Panel><p role="status" className="text-sm text-[#64748B]">Đang tải dữ liệu…</p><div aria-hidden="true" className="mt-4 h-2 w-2/3 animate-pulse rounded bg-[#E2E6EB] motion-reduce:animate-none" /></Panel>;
  if (error) return <Panel><p role="alert" className="text-sm text-[#B4232D]">{error}</p><button type="button" onClick={retry} className="mt-3 min-h-11 rounded-lg border border-[#B4232D] px-4 text-sm font-semibold text-[#B4232D]">Thử lại</button></Panel>;
  return children;
}
