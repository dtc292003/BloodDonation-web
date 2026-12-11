import { Button } from "../../management/ui/Button.jsx";
import { Heading } from "../../management/ui/Heading.jsx";
import { DataState } from "../../management/ui/DataState.jsx";
import { SearchField } from "../../management/ui/SearchField.jsx";
import { AdminAccountsTable } from "./AdminAccountsTable.jsx";
import { TargetPermissions } from "./TargetPermissions.jsx";
import { AdminInviteModal } from "./AdminInviteModal.jsx";
import { AdminReissueModal } from "./AdminReissueModal.jsx";

export function AdminPermissionsView({
  userId,
  permissions,
  mayManage,
  users,
  catalog,
  allowed,
  query,
  setQuery,
  search,
  changePage,
  dialog,
  openDialog,
  closeDialog,
  notice,
  completed,
  refresh,
}) {
  const data = users.data;
  const pageCount = data ? Math.max(1, Math.ceil(data.total / data.size)) : 1;
  return (
    <section className="space-y-5">
      <Heading
        title="Quản lý quản trị viên"
        description="Cấp tài khoản và quản lý quyền làm việc của quản trị viên."
      >
        {mayManage && (
          <div className="flex flex-wrap gap-2">
            <Button onClick={refresh}>Làm mới</Button>
            <Button
              primary
              disabled={
                catalog.loading || Boolean(catalog.error) || !allowed.length
              }
              onClick={() => openDialog("create")}
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-xl"
              >
                add
              </span>
              Thêm quản trị viên
            </Button>
          </div>
        )}
      </Heading>
      {!mayManage ? (
        <p role="alert" className="text-sm text-slate-600">
          Bạn không có quyền quản lý quản trị viên.
        </p>
      ) : (
        <>
          {notice && (
            <p
              role="status"
              className={`rounded-md border bg-white p-4 text-sm leading-6 ${notice.warning ? "border-amber-300 text-amber-900" : "border-emerald-200 text-emerald-800"}`}
            >
              {notice.text}
            </p>
          )}
          {catalog.error && <DataState resource={catalog} />}
          <form onSubmit={search} className="flex flex-wrap items-end gap-2">
            <SearchField
              value={query}
              onChange={(value) => setQuery(value.slice(0, 255))}
            />
            <Button type="submit">Tìm kiếm</Button>
          </form>
          <DataState resource={users}>
            {data && (
              <>
                <p className="text-sm text-slate-600">
                  {data.total} quản trị viên
                </p>
                <AdminAccountsTable
                  rows={data.items}
                  userId={userId}
                  permissions={permissions}
                  openDialog={openDialog}
                  catalogReady={
                    !catalog.loading && !catalog.error && Boolean(catalog.data)
                  }
                />
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
                  <span>
                    Trang {data.page + 1}/{pageCount}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      disabled={data.page === 0}
                      onClick={() => changePage(data.page - 1)}
                    >
                      Trước
                    </Button>
                    <Button
                      disabled={data.page + 1 >= pageCount}
                      onClick={() => changePage(data.page + 1)}
                    >
                      Sau
                    </Button>
                  </div>
                </div>
              </>
            )}
          </DataState>
          {dialog?.type === "create" && (
            <AdminInviteModal
              allowed={allowed}
              onClose={closeDialog}
              onComplete={completed}
            />
          )}
          {dialog?.type === "permissions" && (
            <TargetPermissions
              key={dialog.target.userId}
              target={dialog.target}
              catalog={catalog.data ?? []}
              onClose={closeDialog}
              onChanged={users.retry}
            />
          )}
          {dialog?.type === "reissue" && (
            <AdminReissueModal
              target={dialog.target}
              userId={userId}
              permissions={permissions}
              onClose={closeDialog}
              onComplete={completed}
            />
          )}
        </>
      )}
    </section>
  );
}
