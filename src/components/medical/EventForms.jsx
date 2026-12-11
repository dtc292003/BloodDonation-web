import { inputClass as fieldClass } from "../../components/management/ui/formStyles.js";
import { donationEventApi } from "../../api/shared/donationEventApi.js";
import { eventTimeSlotApi } from "../../api/shared/eventTimeSlotApi.js";
import { slotPayload } from "../../utils/medical/medicalRules.js";
import { eventPayload, localInput } from "../../utils/medical/medicalView.js";
import { ModalForm, TextField, SelectField, Field } from "./MedicalUI.jsx";
export function EventForm({ event, onClose, onSaved }) {
  return (
    <ModalForm
      title={event ? "Chỉnh sửa sự kiện" : "Tạo sự kiện hiến máu"}
      onClose={onClose}
      onSave={async (fd) => {
        const body = eventPayload(Object.fromEntries(fd));
        const result = event
          ? await donationEventApi.updateEvent(event.eventId, body)
          : await donationEventApi.createEvent(body);
        onSaved(result);
      }}
    >
      <TextField
        caption="Tên sự kiện *"
        name="eventName"
        defaultValue={event?.eventName}
        maxLength={200}
        required
      />
      <SelectField
        caption="Loại hiến *"
        name="donationType"
        defaultValue={event?.donationType || "WHOLE_BLOOD"}
        options={["WHOLE_BLOOD", "PLATELETS"]}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          caption="Bắt đầu *"
          name="startDateTime"
          type="datetime-local"
          required
          defaultValue={localInput(event?.startDateTime)}
        />
        <TextField
          caption="Kết thúc *"
          name="endDateTime"
          type="datetime-local"
          required
          defaultValue={localInput(event?.endDateTime)}
        />
      </div>
      <TextField
        caption="Hạn đăng ký *"
        name="registrationDeadline"
        type="datetime-local"
        required
        defaultValue={localInput(event?.registrationDeadline)}
      />
      <TextField
        caption="Đường dẫn ảnh bìa (không bắt buộc)"
        name="bannerUrl"
        defaultValue={event?.bannerUrl}
        type="url"
        maxLength={500}
      />
      <Field label="Mô tả">
        <textarea
          rows={4}
          name="description"
          className={fieldClass}
          defaultValue={event?.description || ""}
        />
      </Field>
      <p className="text-xs text-slate-500">
        Thời gian theo giờ Việt Nam. Sau khi tạo, thiết lập khung giờ trong
        trang chi tiết. ADMIN xét duyệt sự kiện.
      </p>
    </ModalForm>
  );
}
export function SlotForm({
  event,
  eventId,
  slot,
  locations,
  onClose,
  onSaved,
}) {
  return (
    <ModalForm
      title={slot ? "Chỉnh sửa khung giờ" : "Thêm khung giờ"}
      onClose={onClose}
      onSave={async (fd) => {
        const body = slotPayload(Object.fromEntries(fd), event);
        if (slot) await eventTimeSlotApi.updateSlot(slot.slotId, body);
        else
          await eventTimeSlotApi.createSlot({
            ...body,
            eventId: Number(eventId),
          });
        onSaved();
      }}
    >
      <SelectField
        caption="Địa điểm *"
        name="locationId"
        defaultValue={slot?.locationId}
        options={locations.map((l) => ({
          value: l.locationId,
          label: `${l.locationName} — ${l.address || ""}`,
        }))}
      />
      <TextField
        caption="Bắt đầu *"
        name="startAt"
        type="datetime-local"
        required
        defaultValue={localInput(slot?.startAt)}
      />
      <TextField
        caption="Kết thúc *"
        name="endAt"
        type="datetime-local"
        required
        defaultValue={localInput(slot?.endAt)}
      />
      <TextField
        caption="Sức chứa *"
        name="capacity"
        type="number"
        min="1"
        step="1"
        defaultValue={slot?.capacity || ""}
        required
      />
    </ModalForm>
  );
}
