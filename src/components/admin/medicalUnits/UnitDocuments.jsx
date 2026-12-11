// Giấy tờ riêng tư: nút tải gọi callback đã xác thực Bearer, không dùng href từ server.
import { dateText } from "../../../utils/admin/sharedRules.js";
import { Button } from "../ui/Button.jsx";
import { DataState } from "../ui/DataState.jsx";
import { Table } from "../ui/Table.jsx";

export function UnitDocuments({ resource, busy, download }) {
  return (
    <DataState resource={resource}>
      <Table
        rowKey={(x) => x.documentId}
        rows={resource.data ?? []}
        columns={[
          { label: "Tên tệp", render: (x) => x.fileName },
          { label: "Ngày tải lên", render: (x) => dateText(x.uploadedAt) },
          {
            label: "Thao tác",
            render: (x) => (
              <Button disabled={busy !== null} onClick={() => download(x)}>
                {busy === x.documentId ? "Đang tải…" : "Tải giấy tờ"}
              </Button>
            ),
          },
        ]}
      />
    </DataState>
  );
}
