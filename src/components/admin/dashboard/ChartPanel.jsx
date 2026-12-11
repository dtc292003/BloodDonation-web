// Khung biểu đồ nhẹ, không dùng card lồng nhau hoặc hiệu ứng trang trí.
export function ChartPanel({ title, description, children, tools }) {
  return (
    <section className="min-w-0 border border-slate-200 bg-white p-4 md:p-5">
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-800 md:text-base">
            {title}
          </h2>
          {description && (
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {description}
            </p>
          )}
        </div>
        {tools}
      </header>
      {children}
    </section>
  );
}
