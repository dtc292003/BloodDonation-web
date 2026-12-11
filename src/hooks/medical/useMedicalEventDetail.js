import { useCallback, useState } from "react";
import { useParams } from "react-router";
import { donationEventApi } from "../../api/shared/donationEventApi.js";
import { donationLocationApi } from "../../api/shared/donationLocationApi.js";
import { eventTimeSlotApi } from "../../api/shared/eventTimeSlotApi.js";
import useManagementResource from "../../hooks/useManagementResource.js";
import { array } from "../../utils/medical/medicalView.js";
export default function useMedicalEventDetail() {
  const { eventId } = useParams();
  const id = eventId;
  const load = useCallback(
    (signal) => donationEventApi.event(id, signal),
    [id],
  );
  const slotLoad = useCallback(
    (signal) => eventTimeSlotApi.slots(id, signal).then(array),
    [id],
  );
  const resource = useManagementResource(`medical:event:${id}`, load);
  const slots = useManagementResource(`medical:slots:${id}`, slotLoad);
  const locations = useManagementResource(
    "medical:locations",
    donationLocationApi.locations,
  );
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState("");
  const [tab, setTab] = useState("overview");
  const close = () => setModal(null);
  const saved = () => {
    resource.retry();
    slots.retry();
    setNotice("Đã cập nhật sự kiện.");
  };
  return {
    id,
    resource,
    slots,
    locations,
    modal,
    setModal,
    notice,
    tab,
    setTab,
    close,
    saved,
  };
}
