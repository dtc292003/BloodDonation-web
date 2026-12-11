export function getApiErrorMessage(
  error,
  fallback = "Không thể xử lý yêu cầu. Vui lòng thử lại.",
) {
  const data = error?.response?.data;
  const first = Array.isArray(data?.errors) ? data.errors[0] : null;
  const status = error?.response?.status;
  if (status >= 500) return "Máy chủ đang gặp lỗi. Vui lòng thử lại sau.";
  if (status === 403) return "Bạn không có quyền thực hiện thao tác này.";
  const detail =
    first?.defaultMessage || first?.message || data?.detail || data?.message;
  if (typeof detail === "string" && detail.trim()) {
    const passwordContext = `${first?.field || ""} ${detail}`;
    if (
      /password|mật khẩu|bcrypt/i.test(passwordContext) &&
      /72\s*[- ]?\s*bytes?\b/i.test(detail)
    ) {
      return "Mật khẩu quá dài, vui lòng sử dụng mật khẩu ngắn hơn.";
    }
    return detail;
  }
  if (status === 401)
    return "Thông tin đăng nhập không hợp lệ hoặc phiên đã hết hạn.";
  if (status === 409) return "Dữ liệu bị trùng hoặc trạng thái đã thay đổi.";
  if (status === 429)
    return "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.";
  if (status === 413) return "Dung lượng tệp vượt quá giới hạn máy chủ.";
  if (error?.isAxiosError && !error.response)
    return "Không kết nối được máy chủ. Vui lòng thử lại.";
  if (!error?.isAxiosError && typeof error?.message === "string")
    return error.message;
  return fallback;
}
export async function readApiData(promise) {
  try {
    return (await promise).data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error), { cause: error });
  }
}
