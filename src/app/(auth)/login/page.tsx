
import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { LoginForm } from "@/features/authentication/login/components/login-form";

export default function LoginPage() {
  return (
    <AuthCard
      title="تسجيل الدخول"
    //   description="مرحبًا بعودتك، يرجى إدخال بياناتك لتسجيل الدخول"
    >
      <LoginForm />
    </AuthCard>
  );
}
