import { Suspense } from "react";

import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { OtpForm } from "@/features/authentication/registration/components/otp-form";

export default function VerifyEmailPage() {
  return (
    <AuthCard
      title="تأكيد البريد الإلكتروني"
      // description="يرجى إدخال رمز التحقق المرسل إلى بريدك الإلكتروني"
    >
      {/* OtpForm reads Date.now(), so it must not be prerendered */}
      <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-gray-100" />}>
        <OtpForm type="email" />
      </Suspense>
    </AuthCard>
  );
}