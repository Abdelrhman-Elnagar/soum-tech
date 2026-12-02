
import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { OtpForm } from "@/features/authentication/registration/components/otp-form";

export default function VerifyPhonePage() {
  return (
    <AuthCard
      title="تأكيد رقم الجوال"
    //   description="يرجى إدخال رمز التحقق المرسل إلى رقم جوالك"
    >
      <OtpForm type="phone" />
    </AuthCard>
  );
}
