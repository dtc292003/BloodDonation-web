const tones = { success: "bg-emerald-50 text-emerald-800", warning: "bg-amber-50 text-amber-900", error: "bg-red-50 text-red-800", neutral: "bg-slate-100 text-slate-700" };
export default function StatusBadge({ children, tone = "neutral" }) { return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone] || tones.neutral}`}>{children}</span>; }
