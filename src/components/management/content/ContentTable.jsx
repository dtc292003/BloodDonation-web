// Khối giao diện ContentTable: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import {
  CONTENT_TYPES,
  contentActions,
} from "../../../utils/shared/contentRules.js";
import { dateText } from "../../../utils/shared/managementRules.js";
import { ActionMenu } from "../ui/ActionMenu.jsx";
import { DataState } from "../ui/DataState.jsx";
import { Table } from "../ui/Table.jsx";
import { Status } from "../ui/Status.jsx";
import { Pager } from "../ui/Pager.jsx";
export function ContentTable({
  userId,
  role,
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
              <ActionMenu
                items={[
                  {
                    key: "detail",
                    label: "Xem bài viết",
                    icon: "article",
                    onSelect: () => setDetail(x.contentId),
                  },
                  ...contentActions(x, userId, role)
                    .filter((a) => a !== "EDIT")
                    .map((a) => ({
                      key: a,
                      label: a === "PUBLISH" ? "Công bố" : "Ẩn bài",
                      icon: a === "PUBLISH" ? "publish" : "visibility_off",
                      danger: a === "HIDE",
                      onSelect: () => setAction({ item: x, a }),
                    })),
                ]}
              />
            ),
          },
        ]}
      />
      <Pager page={page} onChange={setPage} hasNext={hasNext} />
    </DataState>
  );
}
