import { Suspense } from "react";

import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { OtpForm } from "@/features/authentication/password-recovery/components/otp-form";

export default function VerifyOtpPage() {
  return (
    <AuthCard title="ادخل الكود المرسل">
      <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-gray-100" />}>
        <OtpForm />
      </Suspense>
    </AuthCard>
  );
}