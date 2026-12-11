import { EMPTY_LOCATION, joinAddress, validateAddress } from "./address.js";
import {
  checkPassword,
  isEmail,
  validateDocument,
} from "../components/registration/registrationUtils.js";
export const INITIAL_MEDICAL_FORM = {
  email: "",
  password: "",
  confirmPassword: "",
  medicalUnitName: "",
  medicalUnitType: "",
  unitAddress: "",
  location: EMPTY_LOCATION,
  unitPhone: "",
  licenseNumber: "",
  representativeName: "",
  representativePhone: "",
  description: "",
};
const joinedAddress = (form) => joinAddress(form.unitAddress, form.location);
export function validateMedicalRegistration(form, documents) {
  const errors = checkPassword(form.password, form.confirmPassword);
  if (!isEmail(form.email) || form.email.trim().length > 255)
    errors.email = "Email không hợp lệ.";
  const required = [
    ["medicalUnitName", 200],
    ["medicalUnitType", 50],
    ["unitPhone", 20],
    ["licenseNumber", 80],
    ["representativeName", 150],
  ];
  for (const [name, max] of required) {
    if (!form[name].trim()) errors[name] = "Vui lòng nhập thông tin này.";
    else if (form[name].trim().length > max)
      errors[name] = `Tối đa ${max} ký tự.`;
  }
  const addressErrors = validateAddress(form.unitAddress, form.location, true);
  if (addressErrors.location) errors.location = addressErrors.location;
  if (addressErrors.detail) errors.unitAddress = addressErrors.detail;
  if (form.representativePhone.trim().length > 20)
    errors.representativePhone = "Tối đa 20 ký tự.";
  if (!documents.length) errors.document = "Vui lòng chọn giấy tờ xác minh.";
  else
    for (const file of documents) {
      const issue = validateDocument(file);
      if (issue) {
        errors.document = `${file.name}: ${issue}`;
        break;
      }
    }
  return errors;
}
export function buildMedicalRegistrationPayload(form) {
  return {
    email: form.email.trim().toLowerCase(),
    password: form.password,
    newMedicalUnit: {
      medicalUnitName: form.medicalUnitName.trim(),
      medicalUnitType: form.medicalUnitType.trim(),
      unitAddress: joinedAddress(form),
      unitPhone: form.unitPhone.trim(),
      licenseNumber: form.licenseNumber.trim(),
      representativeName: form.representativeName.trim(),
      representativePhone: form.representativePhone.trim() || null,
      description: form.description.trim() || null,
    },
  };
}
