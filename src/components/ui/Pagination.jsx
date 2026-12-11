import Button from "./Button";
export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return <nav aria-label="Phân trang" className="flex flex-wrap items-center justify-between gap-3 py-3"><p aria-live="polite" className="text-sm text-[var(--bd-muted,#475569)]">Trang {page} / {totalPages}</p><div className="flex gap-2"><Button variant="outline" disabled={page <= 1} onClick={() => onChange(page - 1)}>Trước</Button><Button variant="outline" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Sau</Button></div></nav>;
}
