import { useTargetPermissions } from "../../../hooks/admin/useTargetPermissions.js";
import { TargetPermissionsView } from "./TargetPermissionsView.jsx";

// Điều phối popup quyền của một tài khoản đã chọn.
export function TargetPermissions({ target, catalog, onClose, onChanged }) {
  const model = useTargetPermissions({ target, catalog, onClose, onChanged });
  return <TargetPermissionsView {...model} />;
}
