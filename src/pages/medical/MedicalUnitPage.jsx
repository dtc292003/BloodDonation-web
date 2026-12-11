import useMedicalUnit from "../../hooks/medical/useMedicalUnit.js";
import { Heading } from "../../components/management/ui/Heading.jsx";
import { DataState } from "../../components/management/ui/DataState.jsx";
import { Details } from "../../components/management/ui/Details.jsx";
import { Button } from "../../components/management/ui/Button.jsx";
import { Status } from "../../components/management/ui/Status.jsx";
import { Icon, Panel } from "../../components/management/ManagementUI.jsx";

export default function MedicalUnitPage() {
  const unit = useMedicalUnit();
  const d = unit.data;
  return (
    <section className="space-y-5">
      <Heading
        title="Hồ sơ đơn vị"
        description="Thông tin đơn vị y tế đã đăng ký và được hệ thống quản lý."
      >
        <Button onClick={unit.retry} disabled={unit.loading}>
          <Icon name="refresh" /> Làm mới
        </Button>
      </Heading>
      <DataState resource={unit}>
        {d && (
          <>
            <Panel>
              <div className="flex flex-wrap items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-[#FBEDEF] text-[#B4232D]">
                  <Icon name="domain" className="text-3xl" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="wrap-break-word text-xl font-semibold">
                    {d.medicalUnitName}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {d.medicalUnitType || "Đơn vị y tế"}
                  </p>
                </div>
                <Status value={d.medicalUnitStatus} />
              </div>
            </Panel>
            <div className="grid gap-4 xl:grid-cols-2">
              <Panel>
                <h3 className="mb-2 font-semibold">Thông tin đơn vị</h3>
                <Details
                  fields={[
                    ["Số giấy phép", d.licenseNumber],
                    ["Địa chỉ", d.unitAddress],
                    ["Điện thoại", d.unitPhone],
                    ["Email", d.email],
                    ["Mô tả", d.description],
                  ]}
                />
              </Panel>
              <Panel>
                <h3 className="mb-2 font-semibold">
                  Người đại diện và trạng thái
                </h3>
                <Details
                  fields={[
                    ["Người đại diện", d.representativeName],
                    ["Điện thoại đại diện", d.representativePhone],
                    ["Xét duyệt", <Status value={d.approvalStatus} />],
                    ["Hoạt động", <Status value={d.medicalUnitStatus} />],
                  ]}
                />
              </Panel>
            </div>
            <p className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-600">
              <Icon name="info" className="mt-0.5 shrink-0" /> Hồ sơ chỉ xem.
              Liên hệ quản trị hệ thống nếu cần điều chỉnh thông tin.
            </p>
          </>
        )}
      </DataState>
    </section>
  );
}
