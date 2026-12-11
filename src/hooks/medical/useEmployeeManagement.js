import { useState } from "react";
import { employeeApi } from "../../api/medical/employeeApi.js";
import useManagementResource from "../../hooks/useManagementResource.js";
export default function useEmployeeManagement() {
  const resource = useManagementResource(
    "medical:employees",
    employeeApi.employees,
  );
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState("");
  const saved = () => {
    setNotice(
      "Máy chủ đã xử lý yêu cầu; kiểm tra email nếu vừa cấp mật khẩu tạm.",
    );
    resource.retry();
  };
  const open = (mode, row = null) => {
    setNotice("");
    setDialog({
      mode,
      row,
    });
  };
  const close = () => setDialog(null);
  return {
    resource,
    dialog,
    notice,
    saved,
    open,
    close,
  };
}
