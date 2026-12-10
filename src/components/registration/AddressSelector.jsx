import { useId } from "react";
import useAddressOptions from "../../hooks/useAddressOptions";
import { EMPTY_LOCATION, selectProvince, selectWard } from "../../utils/address";
import { fieldWrapper, fieldLabel, fieldRequired, fieldControl, fieldControlError, fieldError } from "./fields/fieldStyles";

function AddressSelect({ label, value, items, onChange, placeholder, disabled, required, error, onRetry }) {
  const id = useId();
  return (
    <div className={fieldWrapper}>
      <label htmlFor={id} className={fieldLabel}>{label}{required && <span className={fieldRequired} aria-hidden="true"> *</span>}</label>
      <select id={id} value={value} onChange={event => onChange(items.find(item => String(item.code) === event.target.value))}
        required={required} disabled={disabled} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}
        className={`${fieldControl} px-3.5 py-2.5 disabled:cursor-not-allowed disabled:bg-[#F7F8FA] ${error ? fieldControlError : ""}`}>
        <option value="">{placeholder}</option>
        {items.map(item => <option key={item.code} value={String(item.code)}>{item.name}</option>)}
      </select>
      {error && <div id={`${id}-error`} className={fieldError} role="alert">{error}{onRetry && <button type="button" onClick={onRetry} className="ml-2 min-h-11 font-semibold text-[#B4232D] underline underline-offset-4 focus-visible:outline-2">Thử tải lại</button>}</div>}
    </div>
  );
}

export default function AddressSelector({ value = EMPTY_LOCATION, onChange, error, required = false }) {
  const options = useAddressOptions(value.provinceCode);
  return (
    <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
      <AddressSelect label="Tỉnh/Thành phố" value={value.provinceCode} items={options.provinces}
        onChange={item => onChange(selectProvince(item))} required={required}
        disabled={options.loadingProvinces || Boolean(options.provinceError)}
        placeholder={options.loadingProvinces ? "Đang tải tỉnh/thành phố…" : "Chọn tỉnh/thành phố"}
        error={options.provinceError || (!value.provinceCode ? error : "")} onRetry={options.provinceError ? options.retryProvinces : undefined} />
      <AddressSelect label="Phường/Xã/Đặc khu" value={value.wardCode} items={options.wards}
        onChange={item => onChange(selectWard(value, item))} required={required}
        disabled={!value.provinceCode || options.loadingWards || Boolean(options.wardError)}
        placeholder={!value.provinceCode ? "Chọn tỉnh/thành phố trước" : options.loadingWards ? "Đang tải phường/xã…" : "Chọn phường/xã/đặc khu"}
        error={options.wardError || (value.provinceCode ? error : "")} onRetry={options.wardError ? options.retryWards : undefined} />
    </div>
  );
}
