import FormInput from "../common/FormInput";
import PrimaryButton from "../common/PrimaryButton";
import ErrorMessage from "../common/ErrorMessage";
export default function TemporaryPasswordForm({
  form,
  error,
  loading,
  change,
  submit,
}) {
  const fields = [
    ["email", "Email", "email", "username"],
    ["temporaryPassword", "Mật khẩu tạm", "password", "current-password"],
    ["newPassword", "Mật khẩu mới", "password", "new-password"],
    ["confirmPassword", "Nhập lại mật khẩu mới", "password", "new-password"],
  ];
  return (
    <form onSubmit={submit} className="space-y-5">
      {fields.map(([name, label, type, autoComplete]) => (
        <FormInput
          key={name}
          id={name}
          label={label}
          type={type}
          autoComplete={autoComplete}
          value={form[name]}
          onChange={change}
          disabled={loading}
          required
        />
      ))}
      {error && <ErrorMessage message={error} />}
      <PrimaryButton type="submit" loading={loading}>
        Đổi mật khẩu
      </PrimaryButton>
    </form>
  );
}
