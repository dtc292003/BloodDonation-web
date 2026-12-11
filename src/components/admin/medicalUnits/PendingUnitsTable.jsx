// Khối giao diện PendingUnitsTable: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import { Button } from "../../management/ui/Button.jsx";
import { DataState } from "../../management/ui/DataState.jsx";
import { Table } from "../../management/ui/Table.jsx";
import { Status } from "../../management/ui/Status.jsx";
export function PendingUnitsTable({ r, rows, setId }) {
  return (
    <DataState resource={r}>
      <Table
        rows={rows}
        rowKey={(x) => x.medicalUnitId}
        columns={[
          {
            label: "Đơn vị",
            render: (x) => (
              <>
                <p className="font-medium">{x.medicalUnitName}</p>
              </>
            ),
          },
          { label: "Giấy phép", render: (x) => x.licenseNumber },
          { label: "Email", render: (x) => x.email },
          {
            label: "Trạng thái",
            render: (x) => <Status value={x.approvalStatus} />,
          },
          {
            label: "Thao tác",
            render: (x) => (
              <Button
                onClick={() => {
                  setId(x.medicalUnitId);
                }}
              >
                Xem hồ sơ
              </Button>
            ),
          },
        ]}
      />
    </DataState>
  );
}
