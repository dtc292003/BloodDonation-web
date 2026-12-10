import useLogout from "../../hooks/useLogout";
export default function LogoutButton() {
  const { loading, logout } = useLogout();
  return <button type="button" onClick={logout} disabled={loading} className="min-h-11 rounded-md border border-[#E2E6EB] px-4 text-sm font-medium text-[#B4232D] transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-[#B4232D] disabled:opacity-60">{loading ? "Đang đăng xuất..." : "Đăng xuất"}</button>;
}
