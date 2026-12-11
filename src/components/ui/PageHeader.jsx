export default function PageHeader({ title, description, actions }) {
  return <div className="mb-6 flex flex-wrap items-start justify-between gap-4"><div className="min-w-0"><h1 className="break-words text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>{description && <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--bd-muted,#475569)]">{description}</p>}</div>{actions}</div>;
}
