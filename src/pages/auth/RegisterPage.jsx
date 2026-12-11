import useUserRegistration from "../../hooks/useUserRegistration";
import UserRegistrationForm from "../../components/registration/user/UserRegistrationForm";
import RegistrationTabs from "../../components/registration/RegistrationTabs";

export default function RegisterPage() {
  const model = useUserRegistration();
  return (
    <div className="w-full min-w-0 space-y-6">
      <div>
        <h1 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.035em] text-[#263445] sm:text-[2rem]">
          Tạo tài khoản cá nhân
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#475569]">
          Điền thông tin để bắt đầu hành trình hiến máu của bạn.
        </p>
      </div>
      <RegistrationTabs active="USER" />
      <p className="text-xs leading-5 text-[#475569]">
        Các trường có dấu{" "}
        <span className="font-semibold text-[#B4232D]">*</span> là bắt buộc.
      </p>
      <UserRegistrationForm {...model} />
    </div>
  );
}
