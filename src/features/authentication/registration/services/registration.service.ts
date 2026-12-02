
import type { CompleteRegistrationFormValues } from "../schemas/complete-registration.schema";

export type RegistrationDraft = Omit<
  CompleteRegistrationFormValues,
  "confirmPassword"
>;

type RegistrationResult = {
  success: boolean;
  message: string;
};

type VerificationState = {
  phoneVerified: boolean;
  emailVerified: boolean;
};

const REGISTRATION_DRAFT_KEY = "registration-draft";
const VERIFICATION_STATE_KEY = "registration-verification";

const PHONE_OTP = "1234";
const EMAIL_OTP = "5678";

export function saveRegistrationDraft(
  values: CompleteRegistrationFormValues,
): RegistrationResult {
  const { confirmPassword, ...registrationData } = values;

  sessionStorage.setItem(
    REGISTRATION_DRAFT_KEY,
    JSON.stringify(registrationData),
  );

  sessionStorage.setItem(
    VERIFICATION_STATE_KEY,
    JSON.stringify({
      phoneVerified: false,
      emailVerified: false,
    }),
  );

  return {
    success: true,
    message: "تم حفظ بيانات التسجيل مؤقتًا",
  };
}

export function getRegistrationDraft(): RegistrationDraft | null {
  const storedDraft = sessionStorage.getItem(REGISTRATION_DRAFT_KEY);

  if (!storedDraft) return null;

  return JSON.parse(storedDraft) as RegistrationDraft;
}

export function verifyRegistrationOtp(
  type: "phone" | "email",
  code: string,
): RegistrationResult {
  const expectedCode = type === "phone" ? PHONE_OTP : EMAIL_OTP;

  if (code !== expectedCode) {
    return {
      success: false,
      message: "رمز التحقق غير صحيح",
    };
  }

  const state = getVerificationState();

  if (!state) {
    return {
      success: false,
      message: "بيانات التسجيل غير موجودة",
    };
  }

  state[type === "phone" ? "phoneVerified" : "emailVerified"] = true;

  sessionStorage.setItem(
    VERIFICATION_STATE_KEY,
    JSON.stringify(state),
  );

  return {
    success: true,
    message: "تم التحقق بنجاح",
  };
}

function getVerificationState(): VerificationState | null {
  const storedState = sessionStorage.getItem(VERIFICATION_STATE_KEY);

  if (!storedState) return null;

  return JSON.parse(storedState) as VerificationState;
}

export function createAccount(): RegistrationResult {
  const draft = getRegistrationDraft();
  const verification = getVerificationState();

  if (!draft || !verification) {
    return {
      success: false,
      message: "بيانات التسجيل غير موجودة، يرجى إعادة التسجيل",
    };
  }

  if (!verification.phoneVerified || !verification.emailVerified) {
    return {
      success: false,
      message: "يرجى إكمال التحقق من رقم الجوال والبريد الإلكتروني",
    };
  }

  sessionStorage.removeItem(REGISTRATION_DRAFT_KEY);
  sessionStorage.removeItem(VERIFICATION_STATE_KEY);

  return {
    success: true,
    message: "تم إنشاء الحساب بنجاح",
  };
}
