import { useState } from "react";

export default function AuthContextPanel({ mode }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  if (!mode) {
    return (
      <aside className="hidden min-w-0 self-start lg:block lg:pt-8">
        <div className="max-w-md border-l-4 border-[#B4232D] pl-6">
          <p className="text-sm font-semibold text-[#B4232D]">BloodDonation</p>
          <p className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-[#263445]">Quản lý và kết nối hiến máu</p>
          <p className="mt-5 text-base leading-7 text-[#475569]">Một tài khoản để tham gia các hoạt động hiến máu và hỗ trợ kết nối cộng đồng.</p>
        </div>
        <ul className="mt-9 max-w-md divide-y divide-[#E2E6EB] border-y border-[#E2E6EB]">
          {["Đăng ký và theo dõi hoạt động hiến máu", "Kết nối người hiến với người cần máu", "Hỗ trợ quản lý tại đơn vị y tế"].map((feature, i) => <li key={feature} className="flex gap-4 py-4 text-sm leading-6 text-[#263445]"><span className="font-medium tabular-nums text-[#B4232D]">0{i + 1}</span>{feature}</li>)}
        </ul>
      </aside>
    );
  }

  const login = mode === "login";
  return (
    <aside className={`relative hidden min-w-0 rounded-l-xl bg-[#E5EBF0] ${login ? "md:block" : "lg:block"}`}>
      <div className={login ? "absolute inset-0 overflow-hidden rounded-l-xl" : "sticky top-8 aspect-[546/577] max-h-[calc(100dvh-4rem)] overflow-hidden rounded-tl-xl"}>
        {!photoFailed && (
          <img
            src={`${import.meta.env.BASE_URL}auth/blood-donation-v10.jpg`}
            alt="Cánh tay người hiến máu cầm bóng đỏ, được nhân viên y tế hỗ trợ."
            width={546}
            height={577}
            decoding="async"
            fetchPriority="high"
            onError={() => setPhotoFailed(true)}
            className="block h-full w-full object-cover object-right"
          />
        )}
      </div>
    </aside>
  );
}
