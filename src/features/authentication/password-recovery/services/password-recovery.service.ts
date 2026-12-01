
import type { ForgotPasswordFormValues } from "../schemas/forgot-password.schema";
import type { ResetPasswordFormValues } from "../schemas/reset-password.schema";

type PasswordRecoveryResult = {
  success: boolean;
  deliveryMethod: "email" | "phone";
  maskedDestination: string;
  message: string;
};

type OtpRecord = {
  code: string;
  expiresAt: number;
};

const OTP_STORAGE_KEY = "password-recovery-otp";
const OTP_EXPIRY_SECONDS = 60;

// Temporary OTP for local development only.
const MOCK_OTP = "1234";

function maskEmail(email: string): string {
  const [username, domain] = email.split("@");

  const visiblePart = username.slice(0, 2);
  const hiddenPart = "*".repeat(Math.max(username.length - 2, 3));

  return `${visiblePart}${hiddenPart}@${domain}`;
}

function maskPhone(phone: string): string {
  const normalizedPhone = phone.replace(/[\s()-]/g, "");

  return `${normalizedPhone.slice(0, 4)}${"*".repeat(
    Math.max(normalizedPhone.length - 7, 3),
  )}${normalizedPhone.slice(-3)}`;
}

function generateMockOtp(): number {
  const expiresAt = Date.now() + OTP_EXPIRY_SECONDS * 1000;

  const otpRecord: OtpRecord = {
    code: MOCK_OTP,
    expiresAt,
  };

  sessionStorage.setItem(OTP_STORAGE_KEY, JSON.stringify(otpRecord));

  return expiresAt;
}

export async function requestPasswordReset(
  values: ForgotPasswordFormValues,
): Promise<PasswordRecoveryResult> {
  const identifier = values.identifier.trim();
  const isEmail = identifier.includes("@");

  const deliveryMethod = isEmail ? "email" : "phone";

  const maskedDestination = isEmail
    ? maskEmail(identifier)
    : maskPhone(identifier);

  generateMockOtp();

  return {
    success: true,
    deliveryMethod,
    maskedDestination,
    message: "تم إرسال رمز التحقق بنجاح",
  };
}

export async function verifyPasswordResetOtp(
  enteredOtp: string,
): Promise<{ success: boolean; message: string }> {
  const storedOtp = sessionStorage.getItem(OTP_STORAGE_KEY);

  if (!storedOtp) {
    return {
      success: false,
      message: "لم يتم العثور على طلب استعادة كلمة المرور",
    };
  }

  const otpRecord: OtpRecord = JSON.parse(storedOtp);

  if (Date.now() > otpRecord.expiresAt) {
    return {
      success: false,
      message: "انتهت صلاحية رمز التحقق، يرجى طلب رمز جديد",
    };
  }

  if (enteredOtp !== otpRecord.code) {
    return {
      success: false,
      message: "رمز التحقق غير صحيح",
    };
  }

  return {
    success: true,
    message: "تم التحقق من رمز التحقق بنجاح",
  };
}

export async function resendPasswordResetOtp(): Promise<{
  success: boolean;
  message: string;
  expiresAt?: number;
}> {
  const recoveryData = sessionStorage.getItem("password-recovery");

  if (!recoveryData) {
    return {
      success: false,
      message: "لا يوجد طلب استعادة كلمة مرور",
    };
  }

  const expiresAt = generateMockOtp();

  return {
    success: true,
    message: "تم إرسال رمز تحقق جديد",
    expiresAt,
  };
}

export function getPasswordResetOtpExpiry(): number | null {
  const storedOtp = sessionStorage.getItem(OTP_STORAGE_KEY);

  if (!storedOtp) return null;

  const otpRecord: OtpRecord = JSON.parse(storedOtp);

  return otpRecord.expiresAt;
}


type ResetPasswordResult = {
  success: boolean;
  message: string;
};

export async function resetPassword(
  values: ResetPasswordFormValues,
): Promise<ResetPasswordResult> {
  const isOtpVerified =
    sessionStorage.getItem("password-recovery-verified") === "true";

  if (!isOtpVerified) {
    return {
      success: false,
      message: "يرجى التحقق من رمز OTP أولاً",
    };
  }

  // Mock password update for local development only.
  sessionStorage.setItem("mock-reset-password", values.password);

  // Clear temporary recovery data after successful reset.
  sessionStorage.removeItem("password-recovery");
  sessionStorage.removeItem("password-recovery-otp");
  sessionStorage.removeItem("password-recovery-verified");

  return {
    success: true,
    message: "تم تغيير كلمة المرور بنجاح",
  };
}

