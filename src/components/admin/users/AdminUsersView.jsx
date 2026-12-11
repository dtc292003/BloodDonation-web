// Bố cục tài khoản: ghép các thành phần, nhận dữ liệu từ hook.
import { Button } from "../../management/ui/Button.jsx";
import { Heading } from "../../management/ui/Heading.jsx";
import { DataState } from "../../management/ui/DataState.jsx";
import { UserTable } from "./UserTable.jsx";
import { ConfirmAction } from "../../management/ui/ConfirmAction.jsx";
import { Pager } from "../../management/ui/Pager.jsx";
import { UserDetail } from "./UserDetail.jsx";
import { UserFilter } from "./UserFilter.jsx";
export function AdminUsersView({
  r,
  query,
  setQuery,
  role,
  setRole,
  status,
  setStatus,
  setPage,
  detail,
  setDetail,
  action,
  setAction,
  notice,
  rows,
  p,
  userId,
  selectAction,
  submitDecision,
}) {
  return (
    <section className="space-y-5">
      <Heading
        title="Tài khoản người dùng"
        description="Tìm tài khoản theo tên hoặc email, xem thông tin và quản lý trạng thái đăng nhập."
      >
        <Button onClick={r.retry}>Làm mới</Button>
      </Heading>
      <UserFilter
        query={query}
        setQuery={setQuery}
        role={role}
        setRole={setRole}
        status={status}
        setStatus={setStatus}
        setPage={setPage}
      />
      {notice && (
        <p role="status" className="text-sm text-emerald-700">
          {notice}
        </p>
      )}
      <DataState resource={r}>
        <p className="text-sm text-[#64748B]">
          {rows.length} tài khoản phù hợp
        </p>
        <UserTable
          rows={rows.slice(p * 20, p * 20 + 20)}
          userId={userId}
          onDetail={setDetail}
          onAction={selectAction}
        />
        <Pager
          page={p}
          onChange={setPage}
          hasNext={(p + 1) * 20 < rows.length}
        />
      </DataState>
      {detail && <UserDetail id={detail} onClose={() => setDetail(null)} />}
      {action && (
        <ConfirmAction
          title={action.a === "LOCK" ? "Khóa tài khoản" : "Mở khóa tài khoản"}
          description={`Xác nhận thay đổi trạng thái đăng nhập của ${action.u.email}.`}
          needsReason
          onClose={() => setAction(null)}
          onSubmit={submitDecision}
        />
      )}
    </section>
  );
}
