import { Link } from "react-router";

import FormInput from "../common/FormInput";
import PrimaryButton from "../common/PrimaryButton";
import ErrorMessage from "../common/ErrorMessage";

export default function LoginForm({
  email,
  password,
  loading,
  error,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}) {
  return (
    <>
      <div className="mb-7 text-center">
        <h1 className="text-[1.85rem] font-semibold leading-tight tracking-[-0.035em] text-[#263445] sm:text-[2rem]">
          Đăng nhập
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#475569]">
          Chào mừng bạn trở lại.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5" aria-busy={loading}>
        <FormInput
          variant="underline"
          id="email"
          label="Địa chỉ email"
          type="email"
          value={email}
          onChange={(event) =>
            onEmailChange(event.target.value)
          }
          placeholder="Nhập email của bạn"
          autoComplete="username"
          required
          disabled={loading}
        />

        <div>
          <FormInput
            variant="underline"
            id="password"
            label="Mật khẩu"
            type="password"
            value={password}
            onChange={(event) =>
              onPasswordChange(event.target.value)
            }
            placeholder="Nhập mật khẩu"
            autoComplete="current-password"
            required
            disabled={loading}
          />
          <div className="mt-1 flex justify-end">
            <Link to="/forgot-password" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#B4232D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">Quên mật khẩu?</Link>
          </div>
        </div>

        {error && <ErrorMessage message={error} />}

        <div className="mx-auto w-full max-w-[240px]">
          <PrimaryButton type="submit" loading={loading}>Đăng nhập</PrimaryButton>
        </div>
      </form>
    </>
  );
}
