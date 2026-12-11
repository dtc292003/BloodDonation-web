import { useCallback } from "react";
import useAuth from "../../hooks/useAuth";
import { getQueue } from "../../api/managementApi.js";
import { roleNavigation, staffQueues } from "../../constants/managementNavigation.js";
import { queueCount, formatNumber } from "../../utils/managementMetrics.js";
import useManagementResource from "../../hooks/useManagementResource.js";
import { Icon, PageHeading, Panel, ResourceState } from "./ManagementUI";
function QueueCard({ item, userId }) {
  const load = useCallback(signal => getQueue(item.path,signal),[item.path]);
  const resource = useManagementResource(`${userId}:${item.key}`,load);
  const count = queueCount(resource.data);
  return <Panel><div className="flex items-center gap-3"><span className="rounded-lg bg-[#FBEDEF] p-2 text-[#B4232D]"><Icon name={item.icon}/></span><h2 className="text-sm font-semibold">{item.title}</h2></div><div className="mt-4"><ResourceState {...resource}>{count ? <><p className="text-3xl font-semibold tabular-nums">{formatNumber(count.value)}</p><p className="mt-1 text-xs text-[#64748B]">{count.label} · không phải số liệu toàn hệ thống</p><button onClick={resource.retry} type="button" className="mt-3 min-h-11 text-sm font-medium text-[#B4232D]">Làm mới</button></> : <p className="text-sm text-[#64748B]">Không đọc được số lượng từ phản hồi API.</p>}</ResourceState></div></Panel>;
}
export default function WorkOverview() {
  const { role, permissions, fullName, userId } = useAuth();
  const tasks = roleNavigation(role, permissions).filter(item=>item.path===null);
  const queues = role === "STAFF" ? staffQueues(permissions) : [];
  return <div className="space-y-6"><PageHeading title={role === "STAFF" ? "Không gian tác nghiệp" : "Không gian quản trị"} description={`Xin chào ${fullName || "bạn"}. Các công việc được hiển thị theo quyền của tài khoản.`}/>{queues.length>0 && <><h2 className="font-semibold">Hàng đợi nghiệp vụ</h2><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{queues.map(item=><QueueCard key={item.key} item={item} userId={userId}/>)}</div></>}<Panel><h2 className="font-semibold">Phạm vi công việc được cấp quyền</h2><p className="mt-2 text-sm text-[#64748B]">Các màn hình tác nghiệp sẽ được kết nối ở module nghiệp vụ tương ứng. Không có quyền báo cáo toàn hệ thống ở màn hình này.</p>{tasks.length ? <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{tasks.map(item=><div key={item.label} className="flex items-center gap-3 rounded-lg border border-[#E2E6EB] p-4"><Icon name={item.icon} className="text-[#B4232D]"/><span className="text-sm font-medium">{item.label}</span></div>)}</div> : <p className="mt-4 text-sm text-[#64748B]">Chưa có quyền nghiệp vụ được cấp. Liên hệ quản lý của bạn.</p>}</Panel></div>;
}
