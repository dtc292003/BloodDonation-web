import { Link } from "react-router";

import useEmailVerification from "../../hooks/useEmailVerification";

import VerifyEmailForm from "../../components/email-verification/VerifyEmailForm";
import VerificationSuccess from "../../components/email-verification/VerificationSuccess";

export default function VerifyEmailPage() {
  const { verified, accountType, normalizedEmail, formProps } =
    useEmailVerification();

  if (verified) {
    return (
      <VerificationSuccess email={normalizedEmail} accountType={accountType} />
    );
  }

  return (
    <div className="w-full min-w-0 space-y-5">
      <div className="space-y-3">
        <span
          className="material-symbols-outlined !text-4xl text-[#B4232D]"
          aria-hidden="true"
        >
          mark_email_unread
        </span>

        <div className="text-xs font-semibold tracking-wide text-[#B4232D]">
          XÁC MINH TÀI KHOẢN
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-[#263445]">
          Xác minh email
        </h1>

        <p className="text-sm leading-6 text-[#475569]">
          Nhập mã gồm 6 chữ số đã được gửi đến địa chỉ email đăng ký.
        </p>
      </div>

      <VerifyEmailForm {...formProps} />

      <p className="text-center text-sm leading-6 text-[#475569] [&_a]:font-semibold [&_a]:text-[#B4232D] [&_a]:hover:underline">
        <Link to="/login">Quay về đăng nhập</Link>
      </p>
    </div>
  );
}
