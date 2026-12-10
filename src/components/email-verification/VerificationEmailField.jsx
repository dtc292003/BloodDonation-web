export default function VerificationEmailField({
  registeredEmail,
  email,
  editEmail,
  maskedEmail,
  onEmailChange,
  onStartEditEmail,
  onFinishEditEmail,
}) {
  if (!editEmail) {
    return (
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-md border border-[#E2E6EB] bg-[#F7F8FA] p-3">
        <span className="min-w-0 break-all text-sm font-medium text-[#263445]">{maskedEmail}</span>

        <button
          className="inline-flex min-h-11 items-center text-sm font-semibold text-[#B4232D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          type="button"
          onClick={onStartEditEmail}
        >
          Thay đổi email
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor="bd-otp-email" className="text-sm font-medium text-[#263445]">
        Email đăng ký
      </label>

      <input
        id="bd-otp-email"
        type="email"
        className="min-h-11 w-full min-w-0 rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#263445] focus:border-[#B4232D] focus:outline-none focus:ring-2 focus:ring-[#B4232D]/20"
        value={email}
        onChange={(event) => onEmailChange(event.target.value)}
        autoComplete="email"
        placeholder="ten@example.com"
        required
      />

      {registeredEmail && (
        <button
          type="button"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-[#B4232D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          onClick={onFinishEditEmail}
        >
          Xong
        </button>
      )}
    </div>
  );
}
