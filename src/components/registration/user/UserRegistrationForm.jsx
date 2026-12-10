import { FormNotice } from "../RegistrationFields";
import UserPersonalFields from "./UserPersonalFields";
import UserPasswordFields from "./UserPasswordFields";
import PrimaryButton from "../../common/PrimaryButton";
import RegistrationErrorSummary from "../RegistrationErrorSummary";

export default function UserRegistrationForm({ form, errors, apiError, submitting, change, submit }) {
  return (
    <form onSubmit={submit} noValidate className="space-y-6" aria-busy={submitting}>
      {apiError && <FormNotice>{apiError}</FormNotice>}
      <RegistrationErrorSummary errors={errors} />
      <fieldset disabled={submitting} className="min-w-0 space-y-7 disabled:opacity-70">
        <UserPersonalFields form={form} errors={errors} onChange={change} />
        <UserPasswordFields form={form} errors={errors} onChange={change} />
      </fieldset>
      <p className="text-sm leading-6 text-[#475569]">Sau khi đăng ký, bạn sẽ nhận mã xác thực qua email để kích hoạt tài khoản.</p>
      <PrimaryButton type="submit" loading={submitting}>Tạo tài khoản</PrimaryButton>
    </form>
  );
}
