
"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  otpSchema,
  type OtpFormValues,
} from "../schemas/otp.schema";

import {
  getPasswordResetOtpExpiry,
  resendPasswordResetOtp,
  verifyPasswordResetOtp,
} from "../services/password-recovery.service";

type RecoveryData = {
  deliveryMethod: "email" | "phone";
  maskedDestination: string;
};

export function OtpForm() {
  const router = useRouter();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [recoveryData, setRecoveryData] = useState<RecoveryData | null>(null);
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isResending, setIsResending] = useState(false);

  const {
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  useEffect(() => {
    const storedRecovery = sessionStorage.getItem("password-recovery");
    const storedExpiry = getPasswordResetOtpExpiry();

    if (!storedRecovery || !storedExpiry) {
      router.replace("/forgot-password");
      return;
    }

    try {
      setRecoveryData(JSON.parse(storedRecovery));
      setExpiresAt(storedExpiry);
    } catch {
      router.replace("/forgot-password");
    }
  }, [router]);

  useEffect(() => {
    if (!expiresAt) return;

    const updateCountdown = () => {
      const remaining = Math.max(
        0,
        Math.ceil((expiresAt - Date.now()) / 1000),
      );

      setRemainingSeconds(remaining);
    };

    updateCountdown();

    const interval = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(interval);
  }, [expiresAt]);

  const updateOtp = (nextOtp: string[]) => {
    setOtp(nextOtp);
    setValue("otp", nextOtp.join(""), {
      shouldValidate: true,
      shouldDirty: true,
    });
    setFeedback(null);
  };

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextOtp = [...otp];

    nextOtp[index] = digit;
    updateOtp(nextOtp);

    if (digit && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();

    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);

    if (!pastedDigits) return;

    const nextOtp = ["", "", "", ""];

    pastedDigits.split("").forEach((digit, index) => {
      nextOtp[index] = digit;
    });

    updateOtp(nextOtp);

    const nextIndex = Math.min(pastedDigits.length, 3);
    inputRefs.current[nextIndex]?.focus();
  };

  const onSubmit = async (values: OtpFormValues) => {
    setFeedback(null);

    const result = await verifyPasswordResetOtp(values.otp);

    if (!result.success) {
      setFeedback(result.message);
      return;
    }

    sessionStorage.setItem("password-recovery-verified", "true");
    router.push("/reset-password");
  };

  const handleResend = async () => {
    setFeedback(null);
    setIsResending(true);

    try {
      const result = await resendPasswordResetOtp();

      if (!result.success || !result.expiresAt) {
        setFeedback(result.message);
        return;
      }

      setExpiresAt(result.expiresAt);
      setOtp(["", "", "", ""]);
      setValue("otp", "");
      inputRefs.current[0]?.focus();
      setFeedback("تم إرسال رمز تحقق جديد");
    } finally {
      setIsResending(false);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${minutes.toString().padStart(2, "0")}:${remaining
      .toString()
      .padStart(2, "0")}`;
  };

  if (!recoveryData) return null;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6"
    >
      <div className="space-y-2 text-center">
        <p className="text-sm text-slate-600">
          {recoveryData.deliveryMethod === "email"
            ? "ادخل الكود المرسل على البريد الإلكتروني"
            : "ادخل الكود المرسل على رقم الجوال"}
        </p>

        <p dir="ltr" className="font-semibold text-slate-800">
          {recoveryData.maskedDestination}
        </p>
      </div>

      <div dir="ltr" className="flex justify-center gap-4">
        {otp.map((digit, index) => (
          <Input
            key={index}
            ref={(element) => {
              inputRefs.current[index] = element;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            value={digit}
            onChange={(event) =>
              handleOtpChange(index, event.target.value)
            }
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            className="h-12 w-15 text-center text-xl font-semibold"
            aria-label={`رقم التحقق ${index + 1}`}
          />
        ))}
      </div>

      <div className="text-center text-sm">
        {remainingSeconds > 0 ? (
          <p className="text-slate-500">
            يمكنك إعادة إرسال الكود بعد{" "}
            <span className="font-semibold text-[#EEA820]" dir="ltr">
              {formatTime(remainingSeconds)}
            </span>
          </p>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending}
            className="font-semibold text-[#1E66F2] disabled:opacity-50"
          >
            {isResending ? "جاري إعادة الإرسال..." : "إعادة إرسال الكود"}
          </button>
        )}
      </div>

      {feedback && (
        <p
          role="alert"
          className={`text-center text-sm ${
            feedback.includes("تم إرسال")
              ? "text-green-600"
              : "text-red-500"
          }`}
        >
          {feedback}
        </p>
      )}

      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={isSubmitting || otp.some((digit) => !digit)}
          className="h-12 flex-1 bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
        >
          {isSubmitting ? "جاري التحقق..." : "استمرار"}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/forgot-password")}
          className="h-12 flex-1 border-[#EEA820] bg-transparent text-base text-[#EEA820] hover:bg-orange-50 hover:text-[#EEA820]"
        >
          <ArrowRight size={18} />
          رجوع
        </Button>
      </div>
    </form>
  );
}
