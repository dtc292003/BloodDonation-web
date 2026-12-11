import useChangePassword from "../../hooks/useChangePassword";
import { RECOVERY_STEP } from "../../hooks/usePasswordRecovery";
import OtpStep from "../../components/password-recovery/OtpStep";
import NewPasswordStep from "../../components/password-recovery/NewPasswordStep";
import PrimaryButton from "../../components/common/PrimaryButton";
export default function ChangePasswordPage() {
  const { step, email, emailStepProps, otpStepProps, passwordStepProps } =
    useChangePassword();
  return (
    <section className="max-w-lg space-y-5 rounded-lg border border-[#E2E6EB] bg-white p-6">
      <h2 className="text-xl font-semibold text-[#263445]">Đổi mật khẩu</h2>
      {step === RECOVERY_STEP.EMAIL && (
        <form onSubmit={emailStepProps.onSubmit} className="space-y-4">
          <p className="break-all text-sm text-[#475569]">
            Mã OTP sẽ được gửi đến {email}.
          </p>
          {emailStepProps.apiError && (
            <p role="alert" className="text-sm text-[#B4232D]">
              {emailStepProps.apiError}
            </p>
          )}
          <PrimaryButton type="submit" loading={emailStepProps.submitting}>
            Gửi OTP
          </PrimaryButton>
        </form>
      )}
      {step === RECOVERY_STEP.OTP && (
        <OtpStep {...otpStepProps} onChangeEmail={undefined} />
      )}
      {step === RECOVERY_STEP.PASSWORD && (
        <NewPasswordStep {...passwordStepProps} />
      )}
    </section>
  );
}
