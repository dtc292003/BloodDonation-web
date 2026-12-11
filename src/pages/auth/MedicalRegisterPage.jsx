import useMedicalRegistration from "../../hooks/useMedicalRegistration";
import MedicalRegistrationForm from "../../components/registration/medical/MedicalRegistrationForm";
import RegistrationTabs from "../../components/registration/RegistrationTabs";

export default function MedicalRegisterPage() {
  const model = useMedicalRegistration();
  return (
    <div className="w-full min-w-0 space-y-6">
      <div>
        <h1 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.035em] text-[#263445] sm:text-[2rem]">
          Đăng ký đơn vị y tế
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#475569]">
          Cung cấp thông tin và giấy tờ để gửi hồ sơ xét duyệt.
        </p>
      </div>
      <RegistrationTabs active="MEDICAL" />
      <p className="text-xs leading-5 text-[#475569]">
        Các trường có dấu{" "}
        <span className="font-semibold text-[#B4232D]">*</span> là bắt buộc.
      </p>
      <MedicalRegistrationForm {...model} />
    </div>
  );
}
