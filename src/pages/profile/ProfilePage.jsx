import { Link } from "react-router";
import useUserProfile from "../../hooks/useUserProfile";
import useAuth from "../../hooks/useAuth";
import { getRolePath } from "../../constants/roles";
import ProfileForm from "../../components/profile/ProfileForm";
export default function ProfilePage() {
  const { role } = useAuth();
  const { profile, error, loading, retry } = useUserProfile();
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-bold tracking-tight text-[#263445]">
        Hồ sơ cá nhân
      </h2>
      {loading ? (
        <p
          role="status"
          className="rounded-lg border border-[#E2E6EB] bg-white p-5 text-sm text-[#475569]"
        >
          Đang tải hồ sơ...
        </p>
      ) : error ? (
        <div role="alert" className="space-y-2 text-sm text-[#B4232D]">
          <p>{error}</p>
          <button type="button" onClick={retry} className="min-h-11 underline">
            Thử lại
          </button>
        </div>
      ) : (
        profile && <ProfileForm key={profile.userId} profile={profile} />
      )}
      <Link
        to={`${getRolePath(role)}/change-password`}
        className="inline-flex min-h-11 items-center text-sm font-medium text-[#B4232D] hover:underline"
      >
        Đổi mật khẩu qua OTP
      </Link>
    </section>
  );
}
