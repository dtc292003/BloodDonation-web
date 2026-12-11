// Khối giao diện PendingEventsList: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import { dateText } from "../../../utils/adminRules.js";
import { LABELS } from "../../../utils/managementMetrics.js";
import { Button } from "../../management/ui/Button.jsx";
import { DataState } from "../../management/ui/DataState.jsx";
import { Table } from "../../management/ui/Table.jsx";
import { Status } from "../../management/ui/Status.jsx";
export function PendingEventsList({ r, rows, setSelected }) {
  return (
    <DataState resource={r}>
      <Table
        rows={rows}
        rowKey={(x) => x.eventId}
        columns={[
          {
            label: "Sự kiện",
            render: (x) => (
              <>
                <p className="font-medium">{x.eventName}</p>
              </>
            ),
          },
          { label: "Bắt đầu", render: (x) => dateText(x.startDateTime) },
          {
            label: "Loại hiến",
            render: (x) => LABELS[x.donationType] ?? "Chưa xác định",
          },
          { label: "Sức chứa", render: (x) => x.totalCapacity ?? "—" },
          {
            label: "Phê duyệt",
            render: (x) => <Status value={x.approvalStatus} />,
          },
          {
            label: "Thao tác",
            render: (x) => (
              <Button onClick={() => setSelected(x.eventId)}>
                Xem chi tiết
              </Button>
            ),
          },
        ]}
      />
    </DataState>
  );
}
