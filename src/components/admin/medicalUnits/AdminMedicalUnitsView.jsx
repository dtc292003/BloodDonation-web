import { Button } from "../../management/ui/Button.jsx";
import { Heading } from "../../management/ui/Heading.jsx";
import { SearchField } from "../../management/ui/SearchField.jsx";
import { Modal } from "../../management/ui/Modal.jsx";
import { UnitDetail } from "./UnitDetail.jsx";
import { PendingUnitsTable } from "./PendingUnitsTable.jsx";

// Chọn hồ sơ trực tiếp từ danh sách, không yêu cầu người dùng nhớ mã đơn vị.
export function AdminMedicalUnitsView({ r, rows, query, setQuery, id, setId }) {
  return (
    <section className="space-y-5">
      <Heading
        title="Đơn vị y tế"
        description="Kiểm tra hồ sơ đăng ký đang chờ duyệt."
      >
        <Button onClick={r.retry}>Làm mới</Button>
      </Heading>
      <SearchField
        value={query}
        onChange={setQuery}
        label="Tìm theo tên đơn vị hoặc email"
      />
      <PendingUnitsTable r={r} rows={rows} setId={setId} />
      <p className="text-xs leading-5 text-slate-500">
        Danh sách hiện chỉ gồm hồ sơ chờ duyệt. Hồ sơ đã xử lý chưa có danh sách
        tra cứu riêng.
      </p>
      {id && (
        <Modal title="Hồ sơ đơn vị y tế" onClose={() => setId(null)}>
          <UnitDetail key={id} id={id} onChanged={r.retry} />
        </Modal>
      )}
    </section>
  );
}
