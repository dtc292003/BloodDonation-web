// Bỏ dấu tiếng Việt và chuẩn hóa chữ hoa/thường; chỉ đối chiếu trường được truyền vào.
export function normalizeSearch(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("vi")
    .replace(/đ/g, "d")
    .trim();
}

export function matchesText(query, ...fields) {
  const keyword = normalizeSearch(query);
  return (
    !keyword || fields.some((field) => normalizeSearch(field).includes(keyword))
  );
}
