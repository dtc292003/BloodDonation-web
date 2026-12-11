import { Table } from "../../management/ui/Table.jsx";
import { Button } from "../../management/ui/Button.jsx";
import { Status } from "../../management/ui/Status.jsx";
import {
  ADMIN_CODES,
  canReissueAdmin,
} from "../../../utils/admin/adminAccountRules.js";
import { dateText } from "../../../utils/adminRules.js";

export function AdminAccountsTable({
  rows,
  userId,
  permissions,
  openDialog,
  catalogReady,
}) {
  return (
    <Table
      rows={rows}
      rowKey={(user) => user.userId}
      empty="Không tìm thấy quản trị viên phù hợp."
      columns={[
        {
          label: "Quản trị viên",
          render: (user) => (
            <>
              <p className="font-medium">
                {user.fullName || "Chưa cập nhật họ tên"}
              </p>
              <p className="mt-1 break-all text-xs text-slate-500">
                {user.email}
              </p>
              {String(user.userId) === String(userId) && (
                <p className="mt-1 text-xs text-slate-500">Tài khoản của bạn</p>
              )}
            </>
          ),
        },
        {
          label: "Trạng thái",
          render: (user) => (
            <div className="space-y-1">
              {user.userStatus === "PENDING_EMAIL" &&
              user.mustChangePassword ? (
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="size-2 rounded-full bg-amber-500" />
                  Chờ đổi mật khẩu
                </span>
              ) : (
                <Status value={user.userStatus} />
              )}
              {user.employmentStatus !== "ACTIVE" && (
                <p className="text-xs text-slate-500">
                  Nhân sự không hoạt động
                </p>
              )}
              {user.mustChangePassword && user.temporaryPasswordExpiresAt && (
                <p className="text-xs text-slate-500">
                  Hạn mật khẩu: {dateText(user.temporaryPasswordExpiresAt)}
                </p>
              )}
            </div>
          ),
        },
        {
          label: "Quyền sử dụng",
          render: (user) => (
            <span className="tabular-nums">
              {
                ADMIN_CODES.filter((code) =>
                  user.permissionCodes.includes(code),
                ).length
              }
              /{ADMIN_CODES.length} quyền
            </span>
          ),
        },
        {
          label: "Thao tác",
          render: (user) => (
            <div className="flex flex-wrap gap-2">
              <Button
                disabled={!catalogReady}
                onClick={() => openDialog("permissions", user)}
              >
                {String(user.userId) === String(userId)
                  ? "Xem quyền của tôi"
                  : "Chỉnh sửa quyền"}
              </Button>
              {canReissueAdmin(user, userId, permissions) && (
                <Button onClick={() => openDialog("reissue", user)}>
                  Cấp lại mật khẩu
                </Button>
              )}
            </div>
          ),
        },
      ]}
    />
  );
}
