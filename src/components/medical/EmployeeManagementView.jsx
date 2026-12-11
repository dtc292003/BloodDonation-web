import { useCallback } from "react";
import { ActionMenu } from "../management/ui/ActionMenu.jsx";
import { employeeApi } from "../../api/medical/employeeApi.js";
import useManagementResource from "../../hooks/useManagementResource.js";
import { array, dateTime } from "../../utils/medical/medicalView.js";
import { canReissue } from "../../utils/medical/medicalRules.js";
import { STAFF_PERMISSIONS } from "../../constants/permissions.js";
import {
  Button,
  PageTitle,
  Resource,
  DataTable,
  Status,
  ModalForm,
  TextField,
  SelectField,
  ConfirmAction,
  Icon,
} from "./MedicalUI.jsx";
const permissionLabels = {
  STAFF_MANAGE_EVENTS: "Quản lý sự kiện",
  STAFF_REVIEW_REGISTRATIONS: "Xét duyệt đăng ký",
  STAFF_CHECK_IN: "Xác nhận đến điểm hiến",
  STAFF_HEALTH_SCREENING: "Khám sàng lọc",
  STAFF_RECORD_DONATIONS: "Ghi nhận lượt hiến",
  STAFF_RECORD_BLOOD_TESTS: "Nhập kết quả xét nghiệm",
  STAFF_PUBLISH_BLOOD_TESTS: "Công bố kết quả xét nghiệm",
  STAFF_MANAGE_BLOOD_REQUESTS: "Quản lý yêu cầu máu",
};
function PermissionFields({ catalog, current = [] }) {
  return (
    <fieldset className="space-y-3 rounded-lg border border-slate-200 p-4">
      <legend className="px-1 text-sm font-semibold">Quyền nhân viên</legend>
      {catalog
        .filter((p) => STAFF_PERMISSIONS.includes(p.permissionCode))
        .map((p) => (
          <label
            className="flex items-start gap-3 text-sm"
            key={p.permissionCode}
          >
            <input
              className="mt-1 accent-[#B4232D]"
              type="checkbox"
              name="permissions"
              value={p.permissionCode}
              defaultChecked={current.includes(p.permissionCode)}
            />
            <span>
              <span className="font-medium">
                {permissionLabels[p.permissionCode]}
              </span>
            </span>
          </label>
        ))}
    </fieldset>
  );
}
function EmployeeDialog({ mode, row, onClose, onSaved }) {
  const load = useCallback(
    async (signal) => {
      if (mode === "invite")
        return {
          catalog: array(await employeeApi.permissions(signal)),
        };
      if (mode === "permissions") {
        const [catalog, granted] = await Promise.all([
          employeeApi.permissions(signal),
          employeeApi.employeePermissions(row.employeeId, signal),
        ]);
        return {
          catalog: array(catalog),
          granted: array(granted),
        };
      }
      return await employeeApi.employee(row.employeeId, signal);
    },
    [mode, row],
  );
  const resource = useManagementResource(
    `medical:employee:${mode}:${row?.employeeId ?? "new"}`,
    load,
  );
  return (
    <>
      <Resource resource={resource}>
        {(d) => (
          <ModalForm
            title={
              {
                invite: "Thêm nhân viên",
                permissions: "Phân quyền nhân viên",
                edit: "Thông tin nhân viên",
                status: "Trạng thái nhân viên",
              }[mode]
            }
            onClose={onClose}
            onSave={async (fd) => {
              if (mode === "invite")
                await employeeApi.inviteStaff({
                  email: String(fd.get("email")).trim(),
                  permissionCodes: fd.getAll("permissions"),
                });
              if (mode === "permissions")
                await employeeApi.setEmployeePermissions(
                  row.employeeId,
                  fd.getAll("permissions"),
                );
              if (mode === "edit" && !String(fd.get("position")).trim())
                throw new Error("Nhập chức vụ nhân viên.");
              if (mode === "edit")
                await employeeApi.updateEmployee(row.employeeId, {
                  position: String(fd.get("position")).trim(),
                  specialization: String(fd.get("specialization")).trim(),
                });
              if (mode === "status")
                await employeeApi.employeeStatus(
                  row.employeeId,
                  fd.get("employmentStatus"),
                );
              onSaved();
            }}
          >
            {mode === "invite" ? (
              <>
                <TextField
                  caption="Email nhân viên *"
                  name="email"
                  type="email"
                  maxLength={255}
                  required
                />
                <PermissionFields catalog={d.catalog} />
                <p className="text-sm text-slate-500">
                  Hệ thống gửi mật khẩu tạm qua email. Nhân viên phải đổi mật
                  khẩu ở lần đăng nhập đầu tiên.
                </p>
              </>
            ) : mode === "permissions" ? (
              <>
                <p className="text-sm text-slate-600">
                  {row.fullName || row.email}
                </p>
                <PermissionFields
                  catalog={d.catalog}
                  current={d.granted.map((p) => p.permissionCode)}
                />
              </>
            ) : mode === "edit" ? (
              <>
                <p className="text-sm text-slate-500">
                  {d.email} · {d.employeeCode || "Chưa có mã"}
                </p>
                <TextField
                  caption="Chức vụ *"
                  name="position"
                  defaultValue={d.position}
                  required
                  maxLength={100}
                />
                <TextField
                  caption="Chuyên môn"
                  name="specialization"
                  defaultValue={d.specialization}
                  maxLength={150}
                />
              </>
            ) : (
              <>
                <p className="text-sm">
                  Trạng thái tài khoản: <Status value={d.userStatus} />
                </p>
                <SelectField
                  caption="Trạng thái làm việc *"
                  name="employmentStatus"
                  defaultValue={d.employmentStatus}
                  options={
                    d.employmentStatus === "LEFT"
                      ? ["LEFT"]
                      : ["ACTIVE", "SUSPENDED", "LEFT"]
                  }
                />
                <p className="text-xs text-slate-500">
                  Việc thay đổi trạng thái sẽ ảnh hưởng quyền truy cập. Backend
                  kiểm tra chuyển trạng thái hợp lệ.
                </p>
              </>
            )}
          </ModalForm>
        )}
      </Resource>
      {(resource.loading || resource.error) && (
        <Button onClick={onClose}>Đóng</Button>
      )}
    </>
  );
}
export default function EmployeeManagementView({
  resource,
  dialog,
  notice,
  saved,
  open,
  close,
}) {
  return (
    <div>
      <PageTitle
        title="Quản lý nhân sự"
        subtitle="Cấp tài khoản, phân quyền và quản lý nhân viên của đơn vị."
        actions={
          <>
            <Button onClick={resource.retry}>
              <Icon name="refresh" /> Làm mới
            </Button>
            <Button primary onClick={() => open("invite")}>
              <Icon name="person_add" /> Thêm nhân viên
            </Button>
          </>
        }
      />
      {notice && (
        <p
          role="status"
          className="mb-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800"
        >
          {notice}
        </p>
      )}
      <Resource resource={resource}>
        {(rows) => (
          <DataTable
            rows={array(rows)}
            rowKey="employeeId"
            searchFields={["fullName", "email"]}
            searchLabel="Tìm theo tên hoặc email"
            filterKey="employmentStatus"
            filters={["ACTIVE", "SUSPENDED", "LEFT"]}
            columns={[
              {
                key: "fullName",
                title: "Nhân viên",
                render: (r) => (
                  <div>
                    <p className="font-semibold">
                      {r.fullName || "Chưa cập nhật tên"}
                    </p>
                    <p className="text-xs text-slate-500">{r.email}</p>
                  </div>
                ),
              },
              {
                key: "employeeCode",
                title: "Mã nhân viên",
              },
              {
                key: "position",
                title: "Chức vụ",
              },
              {
                key: "employmentStatus",
                title: "Làm việc",
                render: (r) => <Status value={r.employmentStatus} />,
              },
              {
                key: "userStatus",
                title: "Tài khoản",
                render: (r) => <Status value={r.userStatus} />,
              },
              {
                key: "joinedAt",
                title: "Ngày vào",
                render: (r) => dateTime(r.joinedAt),
              },
              {
                key: "action",
                title: "Thao tác",
                render: (r) => (
                  <ActionMenu
                    items={[
                      {
                        key: "edit",
                        label: "Chi tiết / chỉnh sửa",
                        icon: "person",
                        onSelect: () => open("edit", r),
                      },
                      ...(r.employmentStatus !== "LEFT"
                        ? [
                            {
                              key: "permissions",
                              label: "Phân quyền",
                              icon: "admin_panel_settings",
                              onSelect: () => open("permissions", r),
                            },
                            {
                              key: "status",
                              label: "Đổi trạng thái",
                              icon: "manage_accounts",
                              onSelect: () => open("status", r),
                            },
                          ]
                        : []),
                      ...(canReissue(r)
                        ? [
                            {
                              key: "password",
                              label: "Cấp lại mật khẩu tạm",
                              icon: "key",
                              onSelect: () => open("password", r),
                            },
                          ]
                        : []),
                    ]}
                  />
                ),
              },
            ]}
          />
        )}
      </Resource>
      {dialog &&
        (dialog.mode === "password" ? (
          <ConfirmAction
            title="Cấp lại mật khẩu tạm"
            description={`Gửi mật khẩu tạm đến ${dialog.row.email}. Xác nhận yêu cầu?`}
            onClose={close}
            onSave={async () => {
              await employeeApi.temporaryPassword(dialog.row.employeeId);
              saved();
            }}
          />
        ) : (
          <>
            <EmployeeDialog
              mode={dialog.mode}
              row={dialog.row}
              onClose={close}
              onSaved={saved}
            />
          </>
        ))}
    </div>
  );
}
