export default function Icon({ name, className = "" }) {
  return <span aria-hidden="true" className={`material-symbols-outlined shrink-0 !text-[20px] ${className}`}>{name}</span>;
}
