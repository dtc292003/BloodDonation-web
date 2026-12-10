import AddressSelector from "../AddressSelector";
import { FormField, SelectField } from "../RegistrationFields";
import { GENDER_OPTIONS } from "../registrationOptions";

import { todayLocal } from "../registrationUtils";

export default function UserPersonalFields({ form, errors, onChange }) {
  return (
    <>
      <section aria-labelledby="personal-heading" className="space-y-5">
      <h2 id="personal-heading" className="text-base font-semibold text-[#263445]">Thông tin cá nhân</h2>
      <FormField
        label="Họ và tên"
        name="fullName"
        value={form.fullName}
        onChange={onChange}
        error={errors.fullName}
        maxLength={150}
        autoComplete="name"
        placeholder="Nhập họ và tên đầy đủ"
        required
      />

      <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          label="Email"
          name="email"
          value={form.email}
          onChange={onChange}
          error={errors.email}
          type="email"
          autoComplete="email"
          placeholder="ten@example.com"
          required
        />

        <FormField
          label="Số điện thoại"
          name="phoneNumber"
          value={form.phoneNumber}
          onChange={onChange}
          error={errors.phoneNumber}
          type="tel"
          autoComplete="tel"
          placeholder="Số điện thoại liên hệ"
          required
        />
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          label="Ngày sinh"
          name="dateOfBirth"
          value={form.dateOfBirth}
          onChange={onChange}
          error={errors.dateOfBirth}
          type="date"
          max={todayLocal()}
          required
        />

        <SelectField
          label="Giới tính"
          name="gender"
          value={form.gender}
          onChange={onChange}
          error={errors.gender}
          options={GENDER_OPTIONS}
          required
        />
      </div>

      </section>
      <section aria-labelledby="address-heading" className="space-y-5 border-t border-[#E2E6EB] pt-7">
      <h2 id="address-heading" className="text-base font-semibold text-[#263445]">Địa chỉ <span className="text-sm font-normal text-[#475569]">(không bắt buộc)</span></h2>
      <AddressSelector value={form.location} onChange={value => onChange({ target: { name: "location", value } })} error={errors.location} />
      <FormField
        label="Địa chỉ chi tiết"
        name="address"
        value={form.address}
        onChange={onChange}
        placeholder="Số nhà, tên đường, khu vực"
        error={errors.address}
        maxLength={255}
        autoComplete="street-address"
      />
      </section>
    </>
  );
}
