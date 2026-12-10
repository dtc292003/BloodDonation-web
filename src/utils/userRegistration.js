import { EMPTY_LOCATION, joinAddress, validateAddress } from "./address.js";
import {
  checkPassword,
  isEmail,
  isPastDate,
} from "../components/registration/registrationUtils.js";

// Dữ liệu khởi tạo
export const INITIAL_USER_FORM = {
  fullName: "",
  email: "",
  phoneNumber: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  location: EMPTY_LOCATION,
  password: "",
  confirmPassword: "",
};

// Kiểm tra thông tin đăng ký
export function validateUserRegistration(form) {
  const errors = checkPassword(form.password, form.confirmPassword);

  // Họ và tên
  if (!form.fullName.trim()) {
    errors.fullName = "Vui lòng nhập họ và tên.";
  } else if (form.fullName.trim().length > 150) {
    errors.fullName = "Họ tên tối đa 150 ký tự.";
  }

  // Email
  if (!isEmail(form.email) || form.email.trim().length > 255) {
    errors.email = "Email không đúng định dạng.";
  }

  // Số điện thoại
  if (!form.phoneNumber.trim() || form.phoneNumber.trim().length > 20) {
    errors.phoneNumber = "Vui lòng nhập số điện thoại.";
  }

  // Ngày sinh
  if (!form.dateOfBirth) {
    errors.dateOfBirth = "Vui lòng chọn ngày sinh.";
  } else if (!isPastDate(form.dateOfBirth)) {
    errors.dateOfBirth = "Ngày sinh phải là ngày trong quá khứ.";
  }

  // Giới tính
  if (!["NAM", "NU", "KHAC"].includes(form.gender)) {
    errors.gender = "Vui lòng chọn giới tính.";
  }

  const addressErrors = validateAddress(form.address, form.location);
  if (addressErrors.location) errors.location = addressErrors.location;
  if (addressErrors.detail) errors.address = addressErrors.detail;
  return errors;
}

// Chuẩn bị payload đúng DTO Backend
export function buildUserRegistrationPayload(form) {
  return {
    fullName: form.fullName.trim(),
    email: form.email.trim().toLowerCase(),
    password: form.password,
    phoneNumber: form.phoneNumber.trim(),
    dateOfBirth: form.dateOfBirth,
    gender: form.gender,
    address: joinAddress(form.address, form.location) || null,
  };
}
