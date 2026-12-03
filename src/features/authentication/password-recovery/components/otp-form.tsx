"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { Button } from "@/shared/components/shadcn-ui/button";
import { OtpForm as SharedOtpForm } from "@/features/authentication/shared/components/otp-form";

import { getPasswordResetOtpExpiry, resendPasswordResetOtp, verifyPasswordResetOtp } from "../services/password-recovery.service";

type RecoveryData = { deliveryMethod: "email" | "phone"; maskedDestination: string };

export function OtpForm() {
  const router = useRouter();
  const [recoveryData, setRecoveryData] = useState<RecoveryData | null>(null);
  const [expiresAt, setExpiresAt] = useState<number | undefined>();

  useEffect(() => {
    const storedRecovery = sessionStorage.getItem("password-recovery");
    const storedExpiry = getPasswordResetOtpExpiry();
    if (!storedRecovery || !storedExpiry) { router.replace("/forgot-password"); return; }
    try { setRecoveryData(JSON.parse(storedRecovery)); setExpiresAt(storedExpiry); }
    catch { router.replace("/forgot-password"); }
  }, [router]);

  if (!recoveryData) return null;

  return <SharedOtpForm
    resendAvailableAt={expiresAt}
    submitLabel="استمرار"
    submittingLabel="جارٍ التحقق..."
    deliveryMethod={recoveryData.deliveryMethod}
    maskedDestination={recoveryData.maskedDestination}
    onVerify={async (otp) => {
      const result = await verifyPasswordResetOtp(otp);
      if (!result.success) return result;
      sessionStorage.setItem("password-recovery-verified", "true");
      router.push("/reset-password");
    }}
    onResend={async () => {
      const result = await resendPasswordResetOtp();
      if (!result.success || !result.expiresAt) return result;
      setExpiresAt(result.expiresAt);
      return { success: true, resendAvailableAt: result.expiresAt };
    }}
    footer={<Button type="button" variant="outline" onClick={() => router.push("/forgot-password")} className="h-12 flex-1 border-[#EEA820] bg-transparent text-base text-[#EEA820] hover:bg-orange-50 hover:text-[#EEA820]"><ArrowRight size={18} />رجوع</Button>}
  />;
}
