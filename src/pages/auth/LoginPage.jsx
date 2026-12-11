import { useLocation } from "react-router";
import useLogin from "../../hooks/useLogin";

import LoginForm from "../../components/auth/LoginForm";
import RegisterLinks from "../../components/auth/RegisterLinks";

export default function LoginPage() {
  const login = useLogin();
  const { state } = useLocation();

  return (
    <>
      {typeof state?.notice === "string" && (
        <p
          role="status"
          className="mb-4 rounded-md border border-[#E2E6EB] p-3 text-sm text-[#475569]"
        >
          {state.notice}
        </p>
      )}
      <LoginForm
        email={login.email}
        password={login.password}
        loading={login.loading}
        error={login.error}
        onEmailChange={login.changeEmail}
        onPasswordChange={login.changePassword}
        onSubmit={login.handleLogin}
      />

      <RegisterLinks />
    </>
  );
}
