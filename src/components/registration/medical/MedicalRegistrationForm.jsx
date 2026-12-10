import { FormNotice } from "../RegistrationFields";
import RegistrationErrorSummary from "../RegistrationErrorSummary";
import PrimaryButton from "../../common/PrimaryButton";
import MedicalAccountSection from "./MedicalAccountSection";
import MedicalUnitSection from "./MedicalUnitSection";
import MedicalDocumentSection from "./MedicalDocumentSection";
export default function MedicalRegistrationForm({ form, files, errors, apiError, submitting, change, changeFile, submit }) {
  return <form onSubmit={submit} noValidate aria-busy={submitting} className="space-y-6">
    {apiError && <FormNotice>{apiError}</FormNotice>}
    <RegistrationErrorSummary errors={errors} />
    <fieldset disabled={submitting} className="min-w-0 space-y-7 disabled:opacity-70">
      <MedicalAccountSection form={form} errors={errors} onChange={change} />
      <MedicalUnitSection form={form} errors={errors} onChange={change} />
      <MedicalDocumentSection files={files} errors={errors} onFileChange={changeFile} />
    </fieldset>
    <p className="rounded-lg border border-[#E2E6EB] bg-[#F7F8FA] p-4 text-sm leading-6 text-[#475569]">Sau khi xác thực email, đơn vị phải chờ quản trị viên xét duyệt trước khi hoạt động.</p>
    <PrimaryButton type="submit" loading={submitting}>Gửi hồ sơ đăng ký</PrimaryButton>
  </form>;
}
