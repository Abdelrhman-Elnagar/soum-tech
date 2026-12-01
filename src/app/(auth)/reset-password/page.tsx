
import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { ResetPasswordForm } from "@/features/authentication/password-recovery/components/reset-password-form";

export default function ResetPasswordPage() {
  return (
    <AuthCard
      title="تأكيد كلمة المرور"
      description="برجاء تأكيد كلمة المرور الجديدة"
    >
      <ResetPasswordForm />
    </AuthCard>
  );
}
