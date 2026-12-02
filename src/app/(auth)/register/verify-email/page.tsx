
import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { OtpForm } from "@/features/authentication/registration/components/otp-form";

export default function VerifyEmailPage() {
  return (
    <AuthCard
      title="تأكيد البريد الإلكتروني"
    //   description="يرجى إدخال رمز التحقق المرسل إلى بريدك الإلكتروني"
    >
      <OtpForm type="email" />
    </AuthCard>
  );
}
