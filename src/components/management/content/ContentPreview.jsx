// Khối giao diện ContentPreview: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import {
  CONTENT_TYPES,
  contentActions,
} from "../../../utils/shared/contentRules.js";
import { dateText } from "../../../utils/shared/managementRules.js";
import { Button } from "../ui/Button.jsx";
import { DataState } from "../ui/DataState.jsx";
import { Status } from "../ui/Status.jsx";
import { Details } from "../ui/Details.jsx";
export function ContentPreview({ onEdit, userId, role, r, c }) {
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
          {contentActions(c, userId, role).includes("EDIT") && (
            <Button onClick={() => onEdit(c)}>Chỉnh sửa bản nháp</Button>
          )}
        </>
      )}
    </DataState>
  );
}
