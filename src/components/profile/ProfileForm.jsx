import useProfileForm from "../../hooks/useProfileForm";
import { FormField, SelectField } from "../registration/RegistrationFields";
import { GENDER_OPTIONS } from "../registration/registrationOptions";
import PrimaryButton from "../common/PrimaryButton";
export default function ProfileForm({ profile }) {
  const { form, error, notice, loading, change, submit } = useProfileForm(profile);
  const fields = [["fullName", "Họ và tên", 150, "text"], ["phoneNumber", "Điện thoại", 20, "tel"], ["dateOfBirth", "Ngày sinh", undefined, "date"], ["address", "Địa chỉ", 255, "text"], ["avatarUrl", "URL ảnh đại diện", 500, "url"]];
  return <form onSubmit={submit} className="max-w-3xl space-y-6 rounded-lg border border-[#E2E6EB] bg-white p-5 sm:p-6">
    <p className="break-all text-sm text-[#475569]">Email đăng nhập: {profile.email} (không thể sửa tại đây)</p>
    <fieldset disabled={loading} className="grid min-w-0 gap-4 sm:grid-cols-2">
      {fields.map(([name, label, maxLength, type]) => <FormField key={name} name={name} label={label} value={form[name]} onChange={change} type={type} maxLength={maxLength} required={name === "fullName"} />)}
      <SelectField name="gender" label="Giới tính" options={GENDER_OPTIONS} value={form.gender} onChange={change} />
    </fieldset>
    {error && <p role="alert" className="text-sm text-[#B4232D]">{error}</p>}
    {notice && <p role="status" className="text-sm text-green-700">{notice}</p>}
    <PrimaryButton type="submit" loading={loading}>Lưu hồ sơ</PrimaryButton>
  </form>;
}
