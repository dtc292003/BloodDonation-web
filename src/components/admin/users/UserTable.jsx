// Cấu hình cột và hiển thị danh sách tài khoản; không gọi API.
import { userActions } from "../../../utils/admin/usersRules.js";
import { getRoleLabel } from "../../../constants/roles.js";
import { Button } from "../../management/ui/Button.jsx";
import { Status } from "../../management/ui/Status.jsx";
import { Table } from "../../management/ui/Table.jsx";

export function UserTable({ rows, userId, onDetail, onAction }) {
  const columns = [
    {
      label: "Tài khoản",
      render: (u) => (
        <>
          <p className="font-medium">{u.fullName || u.email}</p>
          <p className="mt-1 text-xs text-[#64748B]">{u.email}</p>
        </>
      ),
    },
    { label: "Vai trò", render: (u) => getRoleLabel(u.roleName) },
    { label: "Trạng thái", render: (u) => <Status value={u.userStatus} /> },
    {
      label: "Email",
      render: (u) => (u.emailVerified ? "Đã xác thực" : "Chưa xác thực"),
    },
    {
      label: "Thao tác",
      render: (u) => (
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => onDetail(u.userId)}>Chi tiết</Button>
          {userActions(u, userId).map((a) => (
            <Button
              key={a}
              danger={a === "LOCK"}
              onClick={() => onAction({ u, a })}
            >
              {a === "LOCK" ? "Khóa" : "Mở khóa"}
            </Button>
          ))}
        </div>
      ),
    },
  ];
  return <Table columns={columns} rows={rows} rowKey={(user) => user.userId} />;
}
