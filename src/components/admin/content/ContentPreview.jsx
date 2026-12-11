// Khối giao diện ContentPreview: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import {
  CONTENT_TYPES,
  contentActions,
  dateText,
} from "../../../utils/adminRules.js";
import { Button } from "../../management/ui/Button.jsx";
import { DataState } from "../../management/ui/DataState.jsx";
import { Status } from "../../management/ui/Status.jsx";
import { Details } from "../../management/ui/Details.jsx";
export function ContentPreview({ onEdit, userId, r, c }) {
  return (
    <DataState resource={r}>
      {c && (
        <>
          <h3 className="text-xl font-semibold">{c.title}</h3>
          <Details
            fields={[
              ["Loại nội dung", CONTENT_TYPES[c.contentType]],
              ["Trạng thái", <Status value={c.contentStatus} />],
              ["Ngày tạo", dateText(c.createdAt)],
              ["Ngày công bố", dateText(c.publishedAt)],
            ]}
          />
          <p className="whitespace-pre-wrap wrap-break-word text-sm leading-7">
            {c.body}
          </p>
          {contentActions(c, userId).includes("EDIT") && (
            <Button onClick={() => onEdit(c)}>Chỉnh sửa bản nháp</Button>
          )}
        </>
      )}
    </DataState>
  );
}
