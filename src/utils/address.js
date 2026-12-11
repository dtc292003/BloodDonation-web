export const EMPTY_LOCATION = Object.freeze({
  provinceCode: "",
  provinceName: "",
  wardCode: "",
  wardName: "",
});

export function joinAddress(detail, location = EMPTY_LOCATION) {
  return [detail, location.wardName, location.provinceName]
    .map((value) => (value ?? "").trim())
    .filter(Boolean)
    .join(", ");
}

export function validateAddress(
  detail,
  location = EMPTY_LOCATION,
  required = false,
) {
  const errors = {};
  const entered = Boolean(
    detail.trim() ||
    location.provinceCode ||
    location.wardCode ||
    location.provinceName ||
    location.wardName,
  );
  if (!required && !entered) return errors;
  if (!location.provinceCode || !location.provinceName)
    errors.location = "Vui lòng chọn tỉnh/thành phố.";
  else if (!location.wardCode || !location.wardName)
    errors.location = "Vui lòng chọn phường/xã/đặc khu.";
  if (required && !detail.trim())
    errors.detail = "Vui lòng nhập địa chỉ chi tiết.";
  if (joinAddress(detail, location).length > 255)
    errors.detail = "Địa chỉ đầy đủ tối đa 255 ký tự.";
  return errors;
}

export function selectProvince(item) {
  return {
    ...EMPTY_LOCATION,
    provinceCode: item ? String(item.code) : "",
    provinceName: item?.name ?? "",
  };
}

export function selectWard(location, item) {
  return {
    ...location,
    wardCode: item ? String(item.code) : "",
    wardName: item?.name ?? "",
  };
}
