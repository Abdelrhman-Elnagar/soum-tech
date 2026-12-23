import { Suspense } from "react";

import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { OtpForm } from "@/features/authentication/registration/components/otp-form";

export default function VerifyPhonePage() {
  return (
    <AuthCard
      title="تأكيد رقم الجوال"
      // description="يرجى إدخال رمز التحقق المرسل إلى رقم جوالك"
    >
      {/* OtpForm reads Date.now(), so it must not be prerendered */}
      <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-gray-100" />}>
        <OtpForm type="phone" />
      </Suspense>
    </AuthCard>
  );
}