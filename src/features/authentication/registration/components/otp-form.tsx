
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Mail, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  otpSchema,
  type OtpFormValues,
} from "../schemas/otp.schema";

import {
  verifyRegistrationOtp,
  createAccount,
} from "../services/registration.service";

type OtpFormProps = {
  type: "phone" | "email";
};

const OTP_EXPIRY_SECONDS = 60;

export function OtpForm({ type }: OtpFormProps) {
  const router = useRouter();

  const [secondsRemaining, setSecondsRemaining] = useState(
    OTP_EXPIRY_SECONDS,
  );
  const [feedback, setFeedback] = useState<string | null>(null);

  const isPhoneVerification = type === "phone";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  // Countdown for resending the verification code.
  useEffect(() => {
    if (secondsRemaining === 0) return;

    const interval = window.setInterval(() => {
      setSecondsRemaining((current) =>
        current > 0 ? current - 1 : 0,
      );
    }, 1000);

    return () => window.clearInterval(interval);
  }, [secondsRemaining]);

  const onSubmit = async (values: OtpFormValues) => {
    setFeedback(null);

    const result = verifyRegistrationOtp(type, values.otp);

    if (!result.success) {
      setFeedback(result.message);
      return;
    }

    if (isPhoneVerification) {
      router.push("/register/verify-email");
      return;
    }

    const accountResult = createAccount();

    if (!accountResult.success) {
      setFeedback(accountResult.message);
      return;
    }

    router.push("/dashboard");
  };

  const handleResendCode = () => {
    // Mock behavior: no real SMS or email is sent.
    setSecondsRemaining(OTP_EXPIRY_SECONDS);
    setFeedback("تمت إعادة إرسال رمز التحقق بنجاح");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6"
    >
      {/* Verification Icon */}
      <div className="flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEA820]/10 text-[#EEA820]">
          {isPhoneVerification ? (
            <Phone size={28} />
          ) : (
            <Mail size={28} />
          )}
        </div>
      </div>

      {/* Description */}
      {/* <div className="space-y-2 text-center">
        <h2 className="text-xl font-bold text-slate-800">
          {isPhoneVerification
            ? "تأكيد رقم الجوال"
            : "تأكيد البريد الإلكتروني"}
        </h2>

        <p className="text-sm leading-6 text-slate-500">
          {isPhoneVerification
            ? "أدخل رمز التحقق المرسل إلى رقم جوالك"
            : "أدخل رمز التحقق المرسل إلى بريدك الإلكتروني"}
        </p>
      </div> */}

      {/* OTP Input */}
      <div className="space-y-2">
        <Label htmlFor="otp">رمز التحقق</Label>

        <Input
          id="otp"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={4}
          placeholder="----"
          dir="ltr"
          className="h-14 text-center text-2xl font-bold tracking-[0.7em]"
          aria-invalid={!!errors.otp}
          {...register("otp", {
            onChange: () => setFeedback(null),
          })}
        />

        {errors.otp && (
          <p className="text-sm text-destructive" role="alert">
            {errors.otp.message}
          </p>
        )}
      </div>

      {/* Resend Code */}
      <div className="text-center text-sm">
        {secondsRemaining > 0 ? (
          <p className="text-slate-500">
            يمكنك إعادة إرسال الرمز بعد{" "}
            <span className="font-semibold text-[#EEA820]" dir="ltr">
              {secondsRemaining}
            </span>{" "}
            ثانية
          </p>
        ) : (
          <button
            type="button"
            onClick={handleResendCode}
            className="font-semibold text-[#EEA820] hover:underline"
          >
            إعادة إرسال رمز التحقق
          </button>
        )}
      </div>

      {/* Feedback */}
      {feedback && (
        <p
          role="alert"
          className="text-center text-sm text-red-600"
        >
          {feedback}
        </p>
      )}

      {/* Submit */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 w-full bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
      >
        {isSubmitting ? "جارٍ التحقق..." : "تأكيد"}
      </Button>
    </form>
  );
}
