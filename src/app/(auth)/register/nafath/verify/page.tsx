
import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { NafathRequestView } from "@/features/authentication/identity-verification/components/nafath-request";

export default function NafathVerifyPage() {
  return (
    <AuthCard
      title="تسجيل حساب من خلال نفاذ"
      description="يرجى إكمال عملية التحقق من خلال تطبيق نفاذ"
    >
      <NafathRequestView />
    </AuthCard>
  );
}
