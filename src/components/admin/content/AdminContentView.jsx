// Bố cục nội dung: ghép các thành phần, nhận dữ liệu từ hook.
import { SearchField } from "../../management/ui/SearchField.jsx";
import { Button } from "../../management/ui/Button.jsx";
import { Heading } from "../../management/ui/Heading.jsx";
import { ConfirmAction } from "../../management/ui/ConfirmAction.jsx";
import { ContentEditor } from "./ContentEditor.jsx";
import { ContentDetail } from "./ContentDetail.jsx";
import { ContentTable } from "./ContentTable.jsx";
export function AdminContentView({
  userId,
  query,
  setQuery,
  hasNext,
  page,
  setPage,
  editor,
  setEditor,
  detail,
  setDetail,
  action,
  setAction,
  notice,
  setNotice,
  r,
  rows,
  submitDecision,
}) {
  return (
    <section className="space-y-5">
      <Heading
        title="Quản lý bài viết"
        description="Viết và công bố bài của bạn, kiểm tra các bài viết trên hệ thống."
      >
        <div className="flex gap-2">
          <Button onClick={r.retry}>Làm mới</Button>
          <Button primary onClick={() => setEditor({})}>
            Tạo bài viết
          </Button>
        </div>
      </Heading>
      {notice && (
        <p role="status" className="text-sm text-emerald-700">
          {notice}
        </p>
      )}
      <SearchField
        value={query}
        onChange={setQuery}
        label="Tìm tiêu đề trong trang này"
      />
      <ContentTable
        userId={userId}
        page={page}
        setPage={setPage}
        setDetail={setDetail}
        setAction={setAction}
        r={r}
        rows={rows}
        hasNext={hasNext}
      />
      {detail && (
        <ContentDetail
          id={detail}
          onClose={() => setDetail(null)}
          onEdit={(item) => {
            setDetail(null);
            setEditor({ item });
          }}
        />
      )}
      {editor && (
        <ContentEditor
          item={editor.item}
          onClose={() => setEditor(null)}
          onSaved={() => {
            setEditor(null);
            setNotice("Đã lưu bản nháp.");
            if (page !== 0) {
              setPage(0);
            } else {
              r.retry();
            }
          }}
        />
      )}
      {action && (
        <ConfirmAction
          title={action.a === "PUBLISH" ? "Công bố bài viết" : "Ẩn bài viết"}
          description={`Xác nhận thao tác với “${action.item.title}”. ${action.a === "HIDE" ? "Bài đã ẩn không có chức năng khôi phục trong phiên bản hiện tại." : ""}`}
          onClose={() => setAction(null)}
          onSubmit={submitDecision}
        />
      )}
    </section>
  );
}
