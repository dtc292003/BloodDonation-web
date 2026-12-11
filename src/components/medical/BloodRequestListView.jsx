import { inputClass as fieldClass } from "../../components/management/ui/formStyles.js";
import { Link } from "react-router";
import { requestPayload } from "../../utils/medical/medicalRules.js";
import { bloodRequestApi } from "../../api/shared/bloodRequestApi.js";
import { array, dateTime, label } from "../../utils/medical/medicalView.js";
import {
  Button,
  PageTitle,
  DataTable,
  Resource,
  Status,
  ModalForm,
  TextField,
  SelectField,
  Field,
  Icon,
} from "./MedicalUI.jsx";
function RequestForm({ unitId, onSaved, onClose }) {
  return (
    <ModalForm
      title="Tạo yêu cầu máu"
      onClose={onClose}
      onSave={async (fd) => {
        const body = requestPayload(Object.fromEntries(fd), unitId);
        const result = await bloodRequestApi.createRequest(body);
        onSaved(result);
      }}
    >
      <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
        Tạo thay cho công dân có tài khoản đang hoạt động. Mã hồ sơ công dân do
        người thụ hưởng cung cấp; không phải số CCCD.
      </p>
      <TextField
        caption="Mã hồ sơ công dân *"
        name="citizenId"
        type="number"
        min="1"
        step="1"
        required
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <SelectField
          caption="Nhóm máu *"
          name="requestedBloodType"
          options={["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"]}
        />
        <SelectField
          caption="Loại hiến *"
          name="donationType"
          options={["WHOLE_BLOOD", "PLATELETS"]}
        />
        <SelectField
          caption="Mức ưu tiên *"
          name="priorityLevel"
          options={["NORMAL", "URGENT", "EMERGENCY"]}
          defaultValue="NORMAL"
        />
        <TextField
          caption="Số người hiến cần *"
          name="requiredDonors"
          type="number"
          min="1"
          step="1"
          required
        />
      </div>
      <TextField
        caption="Thời hạn cần máu (giờ Việt Nam) *"
        name="neededTime"
        type="datetime-local"
        required
      />
      <TextField
        caption="Tên liên hệ *"
        name="contactName"
        maxLength={150}
        required
      />
      <TextField
        caption="Điện thoại liên hệ *"
        name="contactPhone"
        type="tel"
        maxLength={20}
        required
      />
      <Field label="Lý do *">
        <textarea
          className={fieldClass}
          name="reason"
          maxLength={2000}
          required
          rows={4}
        />
      </Field>
      <label className="flex items-start gap-2 text-sm">
        <input
          className="mt-1 accent-[#B4232D]"
          type="checkbox"
          name="consent"
          required
        />
        Tôi xác nhận đã được người thụ hưởng ủy quyền tạo yêu cầu này.
      </label>
    </ModalForm>
  );
}
export default function BloodRequestListView({
  resource,
  creating,
  setCreating,
  navigate,
  unit,
}) {
  return (
    <div>
      <PageTitle
        title="Yêu cầu máu"
        subtitle="Quản lý yêu cầu và kết nối người hiến của đơn vị."
        actions={
          <>
            <Button onClick={resource.retry}>
              <Icon name="refresh" /> Làm mới
            </Button>
            <Button
              primary
              disabled={!unit.data?.medicalUnitId}
              onClick={() => setCreating(true)}
            >
              <Icon name="add" /> Tạo yêu cầu
            </Button>
          </>
        }
      />
      {unit.error && (
        <p className="mb-3 text-sm text-red-700">
          Không tải được mã đơn vị.{" "}
          <Button onClick={unit.retry}>Thử lại</Button>
        </p>
      )}
      <Resource resource={resource}>
        {(rows) => (
          <DataTable
            rows={array(rows)}
            rowKey="requestId"
            searchFields={["reason", "requestedBloodType", "contactName"]}
            filterKey="requestStatus"
            filters={["OPEN", "FULFILLED", "CANCELLED", "EXPIRED"]}
            columns={[
              {
                key: "requestedBloodType",
                title: "Nhóm máu",
                render: (r) => (
                  <strong className="text-lg text-[#B4232D]">
                    {r.requestedBloodType}
                  </strong>
                ),
              },
              {
                key: "reason",
                title: "Yêu cầu",
                render: (r) => (
                  <Link
                    to={`/medical/blood-requests/${r.requestId}`}
                    className="font-medium text-[#B4232D] hover:underline"
                  >
                    {r.reason}
                  </Link>
                ),
              },
              {
                key: "donationType",
                title: "Loại hiến",
                render: (r) => label(r.donationType),
              },
              {
                key: "priorityLevel",
                title: "Ưu tiên",
                render: (r) => <Status value={r.priorityLevel} />,
              },
              {
                key: "neededTime",
                title: "Hạn cần máu",
                render: (r) => dateTime(r.neededTime),
              },
              {
                key: "requiredDonors",
                title: "Đã hiến / cần",
                render: (r) =>
                  `${r.completedDonors ?? "—"}/${r.requiredDonors ?? "—"}`,
              },
              {
                key: "requestStatus",
                title: "Trạng thái",
                render: (r) => <Status value={r.requestStatus} />,
              },
            ]}
          />
        )}
      </Resource>
      {creating && unit.data?.medicalUnitId && (
        <RequestForm
          unitId={unit.data?.medicalUnitId}
          onClose={() => setCreating(false)}
          onSaved={(r) => {
            resource.retry();
            if (r?.requestId)
              navigate(`/medical/blood-requests/${r.requestId}`);
          }}
        />
      )}
    </div>
  );
}
