
import {
  PasswordField,
  FormNotice,
} from "../registration/RegistrationFields";

export default function NewPasswordStep({
  newPassword,
  confirmPassword,
  passwordError,
  confirmPasswordError,
  apiError,
  submitting,
  onNewPasswordChange,
  onConfirmPasswordChange,
  onSubmit,
  onBack,
}) {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight text-[#263445]">Đặt mật khẩu mới</h1>

      <p className="text-sm leading-6 text-[#475569]">
        Tạo mật khẩu mới.
      </p>

      <form
        onSubmit={onSubmit}
        className="flex min-w-0 flex-col gap-4"
        noValidate
      >
        {apiError && <FormNotice>{apiError}</FormNotice>}

        <PasswordField
          label="Mật khẩu mới"
          name="password"
          value={newPassword}
          onChange={(event) =>
            onNewPasswordChange(event.target.value)
          }
          error={passwordError}
        />

        <PasswordField
          label="Xác nhận mật khẩu mới"
          name="confirmPassword"
          value={confirmPassword}
          onChange={(event) =>
            onConfirmPasswordChange(event.target.value)
          }
          error={confirmPasswordError}
        />

        <p className="break-words text-sm leading-6 text-[#475569]">
          Sử dụng mật khẩu từ 8 đến 64 ký tự. Nên kết hợp chữ cái, chữ số và ký tự đặc biệt.
        </p>

        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#B4232D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#941D27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4232D] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={submitting}
        >
          {submitting ? "Đang cập nhật..." : "Đặt lại mật khẩu"}
        </button>

        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-[#B4232D] hover:underline disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2"
          disabled={submitting}
          onClick={onBack}
        >
          Quay lại nhập OTP
        </button>
      </form>
    </>
  );
}
