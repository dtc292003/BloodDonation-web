
import { Link } from "react-router";

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F7F8FA] p-6">
      <h1 className="text-6xl font-bold text-[#B4232D]">
        404
      </h1>

      <p className="mt-4 text-gray-600">
        Trang bạn tìm kiếm không tồn tại.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-[#B4232D] px-5 py-3 font-medium text-white hover:bg-[#941D27]"
      >
        Về trang chủ
      </Link>
    </main>
  );
}

export default NotFoundPage;
