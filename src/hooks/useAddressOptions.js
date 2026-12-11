import { useEffect, useState } from "react";
import { getProvinces, getWards } from "../api/addressApi";

const emptyResult = { key: null, items: [], error: "" };

export default function useAddressOptions(provinceCode) {
  const [provinceRetry, setProvinceRetry] = useState(0);
  const [wardRetry, setWardRetry] = useState(0);
  const [provinceResult, setProvinceResult] = useState(emptyResult);
  const [wardResult, setWardResult] = useState(emptyResult);
  const wardKey = `${provinceCode}:${wardRetry}`;

  useEffect(() => {
    const controller = new AbortController();
    getProvinces(controller.signal)
      .then((items) => {
        if (!controller.signal.aborted)
          setProvinceResult({
            key: provinceRetry,
            items,
            error: items.length ? "" : "Không có dữ liệu tỉnh/thành phố.",
          });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setProvinceResult({
            key: provinceRetry,
            items: [],
            error: "Không tải được tỉnh/thành phố. Vui lòng thử lại.",
          });
      });
    return () => controller.abort();
  }, [provinceRetry]);

  useEffect(() => {
    if (!provinceCode) return;
    const controller = new AbortController();
    getWards(provinceCode, controller.signal)
      .then((items) => {
        if (!controller.signal.aborted)
          setWardResult({
            key: wardKey,
            items,
            error: items.length ? "" : "Không có dữ liệu phường/xã/đặc khu.",
          });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setWardResult({
            key: wardKey,
            items: [],
            error: "Không tải được phường/xã/đặc khu. Vui lòng thử lại.",
          });
      });
    return () => controller.abort();
  }, [provinceCode, wardKey]);

  const provinceReady = provinceResult.key === provinceRetry;
  const wardReady = Boolean(provinceCode) && wardResult.key === wardKey;
  return {
    provinces: provinceReady ? provinceResult.items : [],
    wards: wardReady ? wardResult.items : [],
    loadingProvinces: !provinceReady,
    loadingWards: Boolean(provinceCode) && !wardReady,
    provinceError: provinceReady ? provinceResult.error : "",
    wardError: wardReady ? wardResult.error : "",
    retryProvinces: () => setProvinceRetry((old) => old + 1),
    retryWards: () => setWardRetry((old) => old + 1),
  };
}
