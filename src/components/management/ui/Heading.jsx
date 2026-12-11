// Thành phần UI dùng chung, không chứa nghiệp vụ riêng của màn hình.
export function Heading({ title, description, children }) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E6EB] pb-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#263445]">
          {title}
        </h1>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-[#64748B]">
          {description}
        </p>
      </div>
      {children}
    </header>
  );
}
