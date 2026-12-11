import { Link } from "react-router";

import usePasswordRecovery, {
  RECOVERY_STEP,
} from "../../hooks/usePasswordRecovery";

import EmailStep from "../../components/password-recovery/EmailStep";
import OtpStep from "../../components/password-recovery/OtpStep";
import NewPasswordStep from "../../components/password-recovery/NewPasswordStep";
import ResetSuccess from "../../components/password-recovery/ResetSuccess";

export default function ForgotPasswordPage() {
  const { step, emailStepProps, otpStepProps, passwordStepProps } =
    usePasswordRecovery();

  return (
    <div className="w-full min-w-0 space-y-5">
      <div className="text-xs font-semibold tracking-wide text-[#B4232D]">
        BẢO MẬT TÀI KHOẢN
      </div>

      {step !== RECOVERY_STEP.SUCCESS && (
        <p className="break-words text-sm leading-6 text-[#475569]">
          Bước {step} / 3
        </p>
      )}

      {step === RECOVERY_STEP.EMAIL && <EmailStep {...emailStepProps} />}

      {step === RECOVERY_STEP.OTP && <OtpStep {...otpStepProps} />}

      {step === RECOVERY_STEP.PASSWORD && (
        <NewPasswordStep {...passwordStepProps} />
      )}

      {step === RECOVERY_STEP.SUCCESS && <ResetSuccess />}

      {step !== RECOVERY_STEP.SUCCESS && (
        <p className="text-center text-sm leading-6 text-[#475569] [&_a]:font-semibold [&_a]:text-[#B4232D] [&_a]:hover:underline">
          Nhớ mật khẩu rồi? <Link to="/login">Quay về đăng nhập</Link>
        </p>
      )}
    </div>
  );
}
