import { FormField, FormNotice } from "../registration/RegistrationFields";

export default function OtpStep({
  email,
  otp,
  error,
  apiError,
  notice,
  submitting,
  onOtpChange,
  onSubmit,
  onResend,
  onChangeEmail,
}) {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight text-[#263445]">Nhập mã xác minh</h1>

      <p className="text-sm leading-6 text-[#475569]">
        Mã OTP gồm 6 chữ số, có hiệu lực trong 5 phút.
      </p>

      <p className="break-words text-sm leading-6 text-[#475569]">
        Email: <strong>{email.trim()}</strong>
      </p>

      <form onSubmit={onSubmit} className="flex min-w-0 flex-col gap-4" noValidate>
        {apiError && <FormNotice>{apiError}</FormNotice>}

        {notice && (
          <p className="break-words text-sm leading-6 text-[#475569]" role="status">
            {notice}
          </p>
        )}

        <FormField
          label="Mã OTP"
          name="otp"
          value={otp}
          onChange={(event) => onOtpChange(event.target.value)}
          error={error}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder="Nhập 6 chữ số"
          required
        />

        <button type="submit" className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#B4232D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#941D27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4232D] disabled:cursor-not-allowed disabled:opacity-60" disabled={submitting}>
          Tiếp tục
        </button>

        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-[#B4232D] hover:underline disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2"
          disabled={submitting}
          onClick={onResend}
        >
          {submitting ? "Đang xử lý..." : "Gửi lại mã OTP"}
        </button>

        {onChangeEmail && (
        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-[#B4232D] hover:underline disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2"
          disabled={submitting}
          onClick={onChangeEmail}
        >
          Thay đổi email
        </button>
        )}
      </form>
    </>
  );
}
