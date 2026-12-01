
import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { IdentityForm } from "@/features/authentication/identity-verification/components/identity-form";

export default function NafathRegistrationPage() {
  return (
    <AuthCard
      title="تسجيل حساب من خلال نفاذ"
      description="يرجى إدخال رقم بطاقة الأحوال أو الإقامة للمتابعة"
    >
      <IdentityForm />
    </AuthCard>
  );
}
