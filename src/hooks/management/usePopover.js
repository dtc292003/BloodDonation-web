import { useEffect, useId, useRef, useState } from "react";
import { popoverPosition } from "../../utils/shared/popoverPosition.js";

// Native Popover nằm ở top layer: không bị overflow của bảng hoặc sidebar cắt.
// Browser xử lý click ngoài, Escape và quan hệ focus với nút mở.
export default function usePopover({ width = 224, drawer = false } = {}) {
  const id = useId();
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const trigger = triggerRef.current;
    const panel = panelRef.current;
    if (!trigger || !panel) return;
    const isOpen = () => panel.matches(":popover-open");
    const position = () => {
      const anchor = trigger.getBoundingClientRect();
      // Đặt chiều rộng trước khi đo chiều cao nội dung đã xuống dòng.
      panel.style.width = `${Math.min(width, window.innerWidth - 16)}px`;
      const geometry = popoverPosition(
        anchor,
        {
          width: window.innerWidth,
          height: window.innerHeight,
        },
        { width, height: panel.scrollHeight || 240, drawer },
      );
      Object.assign(panel.style, {
        left: `${geometry.left}px`,
        top: `${geometry.top}px`,
        width: `${geometry.width}px`,
        maxHeight: `${geometry.maxHeight}px`,
      });
      panel.dataset.drawer = String(geometry.mobile);
    };
    const beforeToggle = (event) => {
      if (event.newState === "open") position();
    };
    const toggle = () => {
      const active = isOpen();
      if (active) position();
      setOpen(active);
    };
    const resize = () => {
      if (isOpen()) position();
    };
    const scroll = (event) => {
      if (!isOpen() || panel.contains(event.target)) return;
      if (drawer) position();
      else panel.hidePopover();
    };
    panel.addEventListener("beforetoggle", beforeToggle);
    panel.addEventListener("toggle", toggle);
    window.addEventListener("resize", resize);
    document.addEventListener("scroll", scroll, true);
    return () => {
      panel.removeEventListener("beforetoggle", beforeToggle);
      panel.removeEventListener("toggle", toggle);
      window.removeEventListener("resize", resize);
      document.removeEventListener("scroll", scroll, true);
    };
  }, [width, drawer]);

  function close() {
    const panel = panelRef.current;
    if (panel?.matches(":popover-open")) panel.hidePopover();
  }
  return { id, triggerRef, panelRef, open, close };
}
