export default function OtpDigitInputs({
  digits,
  digitRefs,
  busy,
  error,
  onDigitChange,
  onDigitPaste,
  onDigitKeyDown,
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor="bd-otp-digit-0" className="text-sm font-medium text-[#263445]">
        Mã xác minh OTP
      </label>

      <div className="grid w-full min-w-0 grid-cols-6 gap-1.5 sm:gap-2" aria-label="Nhập mã OTP 6 chữ số">
        {digits.map((digit, index) => (
          <input
            key={index}
            id={`bd-otp-digit-${index}`}
            ref={(element) => {
              digitRefs.current[index] = element;
            }}
            className="h-12 w-full min-w-0 rounded-md border border-[#CBD5E1] bg-white text-center text-lg font-semibold tabular-nums text-[#263445] focus:border-[#B4232D] focus:outline-none focus:ring-2 focus:ring-[#B4232D]/20 aria-invalid:border-red-600 disabled:opacity-60"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            aria-label={`Chữ số thứ ${index + 1} của mã OTP`}
            aria-invalid={Boolean(error)}
            value={digit}
            onChange={(event) => onDigitChange(index, event.target.value)}
            onPaste={(event) => onDigitPaste(event, index)}
            onKeyDown={(event) => onDigitKeyDown(event, index)}
            disabled={busy}
          />
        ))}
      </div>

      <p className="break-words text-sm leading-6 text-[#475569]">Bạn có thể dán cả mã 6 số vào bất kỳ ô nào.</p>
    </div>
  );
}
