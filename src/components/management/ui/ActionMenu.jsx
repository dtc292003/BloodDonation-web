import usePopover from "../../../hooks/management/usePopover.js";
import { Icon } from "../ManagementUI.jsx";
import { Button } from "./Button.jsx";

// items: { key, label, icon, onSelect, disabled?, danger? }; không chứa nghiệp vụ.
export function ActionMenu({ items, label = "Thao tác" }) {
  const { id, triggerRef, panelRef, open, close } = usePopover({ width: 236 });
  if (!items.length) return null;
  return (
    <>
      <Button
        ref={triggerRef}
        popoverTarget={id}
        aria-expanded={open}
        aria-controls={id}
        className="whitespace-nowrap"
        disabled={items.every((item) => item.disabled)}
      >
        {label}
        <Icon
          name="expand_more"
          className={`text-lg transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </Button>
      <div
        id={id}
        ref={panelRef}
        popover="auto"
        aria-label={label}
        className="management-popover fixed inset-auto m-0 overflow-y-auto rounded-lg border border-slate-200 bg-white p-1.5 text-slate-800 shadow-xl"
      >
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            disabled={item.disabled}
            onClick={() => {
              close();
              item.onSelect();
            }}
            className={`flex min-h-10 w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B4232D] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none ${item.danger ? "text-[#B4232D] enabled:hover:bg-red-50" : "text-slate-700 enabled:hover:bg-slate-100"}`}
          >
            <Icon name={item.icon} className="shrink-0 text-xl" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
