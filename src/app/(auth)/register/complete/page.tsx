
import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { CompleteRegistrationForm } from "@/features/authentication/registration/components/complete-registration-form";

export default function CompleteRegistrationPage() {
  return (
    <AuthCard
      title="استكمال التسجيل"
      description="يرجى إدخال بياناتك الشخصية وبيانات حسابك لإتمام التسجيل"
      className="max-w-4xl"
    >
      <CompleteRegistrationForm />
    </AuthCard>
  );
}