import type {
  ContactFormErrors,
  ContactFormValues,
} from "../types/contact.types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "من فضلك أدخل الاسم";
  }

  if (!values.email.trim()) {
    errors.email = "من فضلك أدخل البريد الالكتروني";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "البريد الالكتروني غير صحيح";
  }

  if (values.message.trim().length < 10) {
    errors.message = "الرسالة قصيرة جدًا (10 أحرف على الأقل)";
  }

  return errors;
}