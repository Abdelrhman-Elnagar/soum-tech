import type { ProfileErrors, ProfileFormState } from "../types/profile.types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DIGITS_PATTERN = /^\d+$/;
const REQUIRED = "هذا الحقل مطلوب";

export function validateProfile(form: ProfileFormState): ProfileErrors {
  const errors: ProfileErrors = {};

  if (!form.email.trim()) errors.email = REQUIRED;
  else if (!EMAIL_PATTERN.test(form.email.trim()))
    errors.email = "البريد الإلكتروني غير صحيح";

  if (!form.firstName.trim()) errors.firstName = REQUIRED;
  if (!form.secondName.trim()) errors.secondName = REQUIRED;

  if (!form.postalCode.trim()) errors.postalCode = REQUIRED;
  else if (!DIGITS_PATTERN.test(form.postalCode.trim()))
    errors.postalCode = "أدخل أرقامًا فقط";

  if (!form.auctionCode.trim()) errors.auctionCode = REQUIRED;
  else if (!DIGITS_PATTERN.test(form.auctionCode.trim()))
    errors.auctionCode = "أدخل أرقامًا فقط";

  // Optional: only checked when the person types a new password
  if (form.password) {
    if (form.password.length < 8)
      errors.password = "كلمة المرور يجب ألا تقل عن 8 أحرف";
    else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password))
      errors.password = "كلمة المرور يجب أن تحتوي على حروف وأرقام";
  }

  return errors;
}

export const hasProfileErrors = (errors: ProfileErrors) =>
  Object.keys(errors).length > 0;
