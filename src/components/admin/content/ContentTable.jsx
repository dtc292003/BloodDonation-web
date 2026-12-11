// Khối giao diện ContentTable: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import {
  CONTENT_TYPES,
  contentActions,
  dateText,
} from "../../../utils/adminRules.js";
import { Button } from "../../management/ui/Button.jsx";
import { DataState } from "../../management/ui/DataState.jsx";
import { Table } from "../../management/ui/Table.jsx";
import { Status } from "../../management/ui/Status.jsx";
import { Pager } from "../../management/ui/Pager.jsx";
export function ContentTable({
  userId,
  page,
  setPage,
  setDetail,
  setAction,
  r,
  rows,
  hasNext,
}) {
  return (
    <DataState resource={r}>
      <Table
        rows={rows}
        rowKey={(x) => x.contentId}
        columns={[
          {
            label: "Bài viết",
            render: (x) => (
              <>
                <p className="font-medium">{x.title}</p>
              </>
            ),
          },
          {
            label: "Thể loại",
            render: (x) => CONTENT_TYPES[x.contentType] ?? "Chưa xác định",
          },
          {
            label: "Trạng thái",
            render: (x) => <Status value={x.contentStatus} />,
          },
          { label: "Cập nhật", render: (x) => dateText(x.updatedAt) },
          {
            label: "Thao tác",
            render: (x) => (
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setDetail(x.contentId)}>Xem</Button>
                {contentActions(x, userId)
                  .filter((a) => a !== "EDIT")
                  .map((a) => (
                    <Button
                      key={a}
                      danger={a === "HIDE"}
                      onClick={() => setAction({ item: x, a })}
                    >
                      {a === "PUBLISH" ? "Công bố" : "Ẩn bài"}
                    </Button>
                  ))}
              </div>
            ),
          },
        ]}
      />
      <Pager page={page} onChange={setPage} hasNext={hasNext} />
    </DataState>
  );
}
