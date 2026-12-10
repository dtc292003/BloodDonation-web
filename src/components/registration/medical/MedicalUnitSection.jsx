import AddressSelector from "../AddressSelector";
import { FormField, TextAreaField } from "../RegistrationFields";
export default function MedicalUnitSection({ form, errors, onChange }) {
  const fields = [
    ["medicalUnitName", "Tên đơn vị y tế", 200, true, "text", "Nhập tên đơn vị y tế"], ["medicalUnitType", "Loại hình đơn vị", 50, true, "text", "Ví dụ: Bệnh viện"],
    ["licenseNumber", "Số giấy phép hoạt động", 80, true, "text", "Nhập số giấy phép hoạt động"], ["unitPhone", "Điện thoại đơn vị", 20, true, "tel", "Nhập số điện thoại đơn vị"],
    ["representativeName", "Họ tên người đại diện", 150, true, "text", "Nhập họ và tên người đại diện"], ["representativePhone", "Điện thoại người đại diện (không bắt buộc)", 20, false, "tel", "Nhập số điện thoại người đại diện"],
  ];
  return <section className="space-y-5 border-t border-[#E2E6EB] pt-7" aria-labelledby="medical-unit-heading">
    <h2 id="medical-unit-heading" className="text-base font-semibold text-[#263445]">Thông tin đơn vị y tế</h2>
    <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
    {fields.map(([name, label, maxLength, required, type, placeholder]) => <FormField key={name} name={name} label={label} maxLength={maxLength} required={required} type={type} placeholder={placeholder} value={form[name]} error={errors[name]} onChange={onChange} />)}
    </div>
    <div className="space-y-5">
      <AddressSelector value={form.location} onChange={value => onChange({ target: { name: "location", value } })} error={errors.location} required />
      <FormField label="Địa chỉ chi tiết" name="unitAddress" value={form.unitAddress} onChange={onChange} error={errors.unitAddress} placeholder="Số nhà, tên đường, khu vực" maxLength={255} required />
    </div>
    <TextAreaField label="Mô tả đơn vị (không bắt buộc)" name="description" placeholder="Giới thiệu ngắn về đơn vị y tế" value={form.description} onChange={onChange} error={errors.description} />
  </section>;
}
