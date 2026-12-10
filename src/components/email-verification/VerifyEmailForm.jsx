import VerificationEmailField from "./VerificationEmailField";
import OtpDigitInputs from "./OtpDigitInputs";

export default function VerifyEmailForm({
  registeredEmail,
  email,
  editEmail,
  maskedEmail,
  digits,
  digitRefs,
  submitting,
  resending,
  cooldown,
  busy,
  canVerify,
  error,
  notice,
  onEmailChange,
  onStartEditEmail,
  onFinishEditEmail,
  onDigitChange,
  onDigitPaste,
  onDigitKeyDown,
  onSubmit,
  onResend,
}) {
  return (
    <form className="flex min-w-0 flex-col gap-4" onSubmit={onSubmit} noValidate>
      <VerificationEmailField
        registeredEmail={registeredEmail}
        email={email}
        editEmail={editEmail}
        maskedEmail={maskedEmail}
        onEmailChange={onEmailChange}
        onStartEditEmail={onStartEditEmail}
        onFinishEditEmail={onFinishEditEmail}
      />

      <OtpDigitInputs
        digits={digits}
        digitRefs={digitRefs}
        busy={busy}
        error={error}
        onDigitChange={onDigitChange}
        onDigitPaste={onDigitPaste}
        onDigitKeyDown={onDigitKeyDown}
      />

      {error && (
        <div className="rounded-md border px-4 py-3 text-sm leading-6 border-red-200 bg-red-50 text-red-800" role="alert">
          {error}
        </div>
      )}

      {notice && (
        <div className="rounded-md border px-4 py-3 text-sm leading-6 border-green-200 bg-green-50 text-green-800" role="status">
          {notice}
        </div>
      )}

      <button
        className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#B4232D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#941D27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4232D] disabled:cursor-not-allowed disabled:opacity-60"
        type="submit"
        disabled={!canVerify || resending}
      >
        {submitting ? "Đang xác minh..." : "Xác minh email"}
      </button>

      <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#475569]">
        <span>Chưa nhận được mã?</span>

        <button
          type="button"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-[#B4232D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          onClick={onResend}
          disabled={busy || cooldown > 0}
        >
          {resending
            ? "Đang gửi..."
            : cooldown > 0
              ? `Gửi lại sau ${cooldown}s`
              : "Gửi lại mã OTP"}
        </button>
      </div>
    </form>
  );
}
