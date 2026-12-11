// Bố cục tài khoản: ghép các thành phần, nhận dữ liệu từ hook.
import { dateText } from "../../../utils/adminRules.js";
import { DataState } from "../../management/ui/DataState.jsx";
import { Status } from "../../management/ui/Status.jsx";
import { Details } from "../../management/ui/Details.jsx";
import { Modal } from "../../management/ui/Modal.jsx";
import { getRoleLabel } from "../../../constants/roles.js";
export function UserDetailView({ onClose, r, u }) {
  return (
    <Modal title="Hồ sơ tài khoản" onClose={onClose}>
      <DataState resource={r}>
        {u && (
          <Details
            fields={[
              ["Họ tên", u.fullName],
              ["Email", u.email],
              ["Vai trò", getRoleLabel(u.roleName)],
              ["Trạng thái", <Status value={u.userStatus} />],
              [
                "Email xác thực",
                u.emailVerified ? "Đã xác thực" : "Chưa xác thực",
              ],
              ["Điện thoại", u.phoneNumber],
              ["Ngày sinh", dateText(u.dateOfBirth)],
              ["Địa chỉ", u.address],
            ]}
          />
        )}
      </DataState>
    </Modal>
  );
}
