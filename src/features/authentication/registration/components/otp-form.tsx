"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { OtpForm as SharedOtpForm } from "@/features/authentication/shared/components/otp-form";

import { createAccount, getRegistrationDraft, verifyRegistrationOtp } from "../services/registration.service";

type OtpFormProps = { type: "phone" | "email" };
const OTP_EXPIRY_SECONDS = 60;

function maskDestination(type: OtpFormProps["type"], destination: string) {
  if (type === "phone") {
    return `${destination.slice(0, 4)}${"*".repeat(Math.max(destination.length - 7, 3))}${destination.slice(-3)}`;
  }

  const [username, domain] = destination.split("@");
  return `${username.slice(0, 2)}${"*".repeat(Math.max(username.length - 2, 3))}@${domain}`;
}

export function OtpForm({ type }: OtpFormProps) {
  const router = useRouter();
  const [resendAvailableAt] = useState(
    () => Date.now() + OTP_EXPIRY_SECONDS * 1000,
  );
  const [maskedDestination, setMaskedDestination] = useState("");

  useEffect(() => {
    const draft = getRegistrationDraft();
    const destination = draft?.[type];

    if (destination) setMaskedDestination(maskDestination(type, destination));
  }, [type]);

  return <SharedOtpForm
    resendAvailableAt={resendAvailableAt}
    deliveryMethod={type}
    maskedDestination={maskedDestination}
    onVerify={(otp) => {
      const result = verifyRegistrationOtp(type, otp);
      if (!result.success) return result;
      if (type === "phone") { router.push("/register/verify-email"); return; }
      const accountResult = createAccount();
      if (!accountResult.success) return accountResult;
      router.push("/dashboard");
    }}
    onResend={() => ({ success: true, resendAvailableAt: Date.now() + OTP_EXPIRY_SECONDS * 1000 })}
  />;
}
