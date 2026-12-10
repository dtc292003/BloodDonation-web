export default function RegistrationErrorSummary({ errors }) {
  const count = Object.values(errors || {}).filter(Boolean).length;
  if (!count) return null;
  return <p role="status" className="rounded-lg border border-[#E8C9CC] bg-[#FDF2F2] px-4 py-3 text-sm leading-6 text-[#B4232D]">Có {count} thông tin cần kiểm tra lại. Vui lòng xem thông báo bên dưới từng trường.</p>;
}
