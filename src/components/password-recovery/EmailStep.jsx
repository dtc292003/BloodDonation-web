import { FormField, FormNotice } from "../registration/RegistrationFields";

export default function EmailStep({
  email,
  error,
  apiError,
  submitting,
  onEmailChange,
  onSubmit,
}) {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight text-[#263445]">Quên mật khẩu?</h1>

      <p className="text-sm leading-6 text-[#475569]">
        Nhập email đã đăng ký tài khoản BloodDonation để yêu cầu mã OTP đặt lại
        mật khẩu.
      </p>

      <form onSubmit={onSubmit} noValidate className="flex min-w-0 flex-col gap-4">
        {apiError && <FormNotice>{apiError}</FormNotice>}

        <FormField
          label="Địa chỉ email"
          name="email"
          value={email}
          onChange={(event) => onEmailChange(event.target.value)}
          error={error}
          type="email"
          autoComplete="email"
          placeholder="example@gmail.com"
          required
        />

        <button type="submit" className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#B4232D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#941D27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4232D] disabled:cursor-not-allowed disabled:opacity-60" disabled={submitting}>
          {submitting ? "Đang xử lý..." : "Gửi mã xác minh"}
        </button>
      </form>
    </>
  );
}
