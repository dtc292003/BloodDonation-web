import { useEffect, useId, useRef } from "react";
import Icon from "./Icon";
export default function Dropdown({ label, children }) {
  const id = useId();
  const ref = useRef(null);
  useEffect(() => {
    const closeOutside = event => { if (ref.current?.open && !ref.current.contains(event.target)) ref.current.open = false; };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => { document.removeEventListener("pointerdown", closeOutside); document.removeEventListener("focusin", closeOutside); };
  }, []);
  return <details ref={ref} className="relative" onKeyDown={event => { if (event.key === "Escape" && ref.current?.open) { event.stopPropagation(); ref.current.open = false; ref.current.querySelector("summary")?.focus(); } }}>
    <summary aria-controls={id} className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg border border-[var(--bd-control-line,#CBD5E1)] bg-white px-3 text-sm font-medium [&::-webkit-details-marker]:hidden">{label}<Icon name="expand_more"/></summary>
    <div id={id} className="absolute right-0 z-30 mt-2 w-max min-w-40 max-w-[calc(100vw_-_2rem)] rounded-lg border border-[var(--bd-line,#E2E6EB)] bg-white p-2 shadow-lg" onClick={event => { if (event.target.closest("a,button:not([disabled])")) ref.current.open = false; }}>{children}</div>
  </details>;
}
