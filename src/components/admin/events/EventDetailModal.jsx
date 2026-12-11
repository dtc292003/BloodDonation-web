// Khối giao diện EventDetailModal: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import { eventActions, dateText } from "../../../utils/adminRules.js";
import { LABELS } from "../../../utils/managementMetrics.js";
import { Button } from "../../management/ui/Button.jsx";
import { Status } from "../../management/ui/Status.jsx";
import { Details } from "../../management/ui/Details.jsx";
import { Modal } from "../../management/ui/Modal.jsx";
export function EventDetailModal({ setSelected, action, setAction, event }) {
  return (
    event &&
    !action && (
      <Modal title={event.eventName} onClose={() => setSelected(null)}>
        <Details
          fields={[
            ["Bắt đầu", dateText(event.startDateTime)],
            ["Kết thúc", dateText(event.endDateTime)],
            ["Hạn đăng ký", dateText(event.registrationDeadline)],
            ["Sức chứa", event.totalCapacity],
            ["Loại hiến", LABELS[event.donationType]],
            ["Trạng thái", <Status value={event.eventStatus} />],
            ["Mô tả", event.description],
          ]}
        />
        <div className="flex flex-wrap justify-end gap-2">
          {eventActions(event).map((a) => (
            <Button
              key={a}
              primary={a === "APPROVE"}
              danger={a === "REJECT"}
              onClick={() => setAction(a)}
            >
              {a === "APPROVE" ? "Phê duyệt" : "Từ chối"}
            </Button>
          ))}
        </div>
      </Modal>
    )
  );
}
