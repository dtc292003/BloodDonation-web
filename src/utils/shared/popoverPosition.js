// Tính vị trí trong viewport, tránh bị cắt bởi vùng cuộn của bảng.
export function popoverPosition(
  anchor,
  viewport,
  { width, height, drawer = false },
) {
  const gap = 8;
  const panelWidth = Math.max(1, Math.min(width, viewport.width - gap * 2));
  const below = Math.max(0, viewport.height - anchor.bottom - gap * 2);
  const above = Math.max(0, anchor.top - gap * 2);
  const mobile = drawer && viewport.width < 640;
  const upward = !drawer && below < height && above > below;
  const maxHeight = Math.max(1, upward ? above : below);
  const left = mobile
    ? viewport.width - panelWidth - gap
    : Math.max(
        gap,
        Math.min(anchor.right - panelWidth, viewport.width - panelWidth - gap),
      );
  return {
    left,
    width: panelWidth,
    maxHeight,
    top: upward
      ? Math.max(gap, anchor.top - gap - Math.min(height, maxHeight))
      : anchor.bottom + gap,
    mobile,
  };
}
