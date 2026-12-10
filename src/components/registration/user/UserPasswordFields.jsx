import { PasswordField } from "../RegistrationFields";

export default function UserPasswordFields({ form, errors, onChange }) {
  return (
    <section aria-labelledby="password-heading" className="space-y-4 border-t border-[#E2E6EB] pt-7">
      <h2 id="password-heading" className="text-base font-semibold text-[#263445]">Thiết lập mật khẩu</h2>
      <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
        <PasswordField
          label="Mật khẩu"
          name="password"
          placeholder="Nhập mật khẩu"
          describedBy="user-password-hint"
          value={form.password}
          onChange={onChange}
          error={errors.password}
        />

        <PasswordField
          label="Nhập lại mật khẩu"
          name="confirmPassword"
          placeholder="Nhập lại mật khẩu"
          describedBy="user-password-hint"
          value={form.confirmPassword}
          onChange={onChange}
          error={errors.confirmPassword}
          matches={form.confirmPassword ? form.password === form.confirmPassword : undefined}
        />
      </div>

      <p id="user-password-hint" className="text-xs leading-[1.6] text-[#64748B]">
        Sử dụng mật khẩu từ 8 đến 64 ký tự. Nên kết hợp chữ cái, chữ số và ký tự đặc biệt.
      </p>
    </section>
  );
}
