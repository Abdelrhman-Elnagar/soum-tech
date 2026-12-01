
import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { OtpForm } from "@/features/authentication/password-recovery/components/otp-form";

export default function VerifyOtpPage() {
  return (
    <AuthCard title="ادخل الكود المرسل">
      <OtpForm />
    </AuthCard>
  );
}
