import { FormField, PasswordField } from "../RegistrationFields";

export default function MedicalAccountSection({ form, errors, onChange }) {
  return (
    <section
      className="space-y-4"
      aria-labelledby="bd-medical-account-title"
    >
      <h2 id="bd-medical-account-title" className="text-base font-semibold text-[#263445]">
        Thông tin tài khoản
      </h2>

      <p className="text-sm leading-6 text-[#475569]">
        Email này dùng để đăng nhập, nhận mã xác thực và thông báo.
      </p>

      <FormField
        label="Email cơ sở y tế"
        name="email"
        value={form.email}
        onChange={onChange}
        error={errors.email}
        type="email"
        autoComplete="email"
        maxLength={254}
        placeholder="ten@example.com"
        required
      />

      <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
        <PasswordField
          label="Mật khẩu"
          name="password"
          placeholder="Nhập mật khẩu"
          describedBy="medical-password-hint"
          value={form.password}
          onChange={onChange}
          error={errors.password}
        />

        <PasswordField
          label="Nhập lại mật khẩu"
          name="confirmPassword"
          placeholder="Nhập lại mật khẩu"
          describedBy="medical-password-hint"
          value={form.confirmPassword}
          onChange={onChange}
          error={errors.confirmPassword}
          matches={form.confirmPassword ? form.password === form.confirmPassword : undefined}
        />
      </div>

      <p id="medical-password-hint" className="text-xs leading-5 text-[#475569]">
        Sử dụng mật khẩu từ 8 đến 64 ký tự. Nên kết hợp chữ cái, chữ số và ký tự đặc biệt.
      </p>
    </section>
  );
}
