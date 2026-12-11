import { useCallback, useState } from "react";
import { useParams } from "react-router";
import { bloodRequestApi } from "../../api/shared/bloodRequestApi.js";
import useManagementResource from "../../hooks/useManagementResource.js";
import { array } from "../../utils/medical/medicalView.js";
export default function useBloodRequestDetail() {
  const { requestId } = useParams();
  const id = requestId;
  const load = useCallback(
    (signal) => bloodRequestApi.request(id, signal),
    [id],
  );
  const matchLoad = useCallback(
    (signal) => bloodRequestApi.matches(id, signal).then(array),
    [id],
  );
  const resource = useManagementResource(`medical:request:${id}`, load);
  const matches = useManagementResource(`medical:matches:${id}`, matchLoad);
  const [tab, setTab] = useState("overview");
  const [modal, setModal] = useState(null);
  const [version, setVersion] = useState(0);
  const [notice, setNotice] = useState("");
  const close = () => setModal(null);
  const saved = () => {
    resource.retry();
    matches.retry();
    setVersion((v) => v + 1);
    setNotice("Đã xử lý thành công.");
  };
  return {
    id,
    resource,
    matches,
    tab,
    setTab,
    modal,
    setModal,
    version,
    setVersion,
    notice,
    close,
    saved,
  };
}
