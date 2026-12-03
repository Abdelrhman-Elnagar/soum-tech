
"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

import { Button } from "@/shared/components/shadcn-ui/button";
import { Input } from "@/shared/components/shadcn-ui/input";
import { Label } from "@/shared/components/shadcn-ui/label";

import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "../schemas/reset-password.schema";
import { resetPassword } from "../services/password-recovery.service";

export function ResetPasswordForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  // Prevent access to this screen without successful OTP verification.
  useEffect(() => {
    const isVerified =
      sessionStorage.getItem("password-recovery-verified") === "true";

    if (!isVerified) {
      router.replace("/forgot-password");
    }
  }, [router]);

  const onSubmit = async (values: ResetPasswordFormValues) => {
    setFeedback(null);

    try {
      const result = await resetPassword(values);

      setFeedback(result.message);

      if (result.success) {
        setIsSuccess(true);
      }
    } catch {
      setFeedback("حدث خطأ أثناء تغيير كلمة المرور، حاول مرة أخرى");
    }
  };

  if (isSuccess) {
    return (
      <div className="space-y-5 text-center">
        <p className="text-sm font-medium text-green-600">{feedback}</p>

        <Button
          type="button"
          onClick={() => router.replace("/login")}
          className="h-12 w-full bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
        >
          العودة لتسجيل الدخول
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* New Password */}
      <div className="space-y-2">
        <Label htmlFor="password">كلمة المرور الجديدة</Label>

        <div className="relative">
          <LockKeyhole
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />

          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="أدخل كلمة المرور الجديدة"
            autoComplete="new-password"
            {...register("password")}
            className="h-12 px-10 text-right"
            aria-invalid={!!errors.password}
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {errors.password && (
          <p className="text-xs text-red-500">{errors.password.message}</p>
        )}
      </div>

      {/* Confirm Password */}
      <div className="space-y-2">
        <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>

        <div className="relative">
          <LockKeyhole
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />

          <Input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="أعد إدخال كلمة المرور"
            autoComplete="new-password"
            {...register("confirmPassword")}
            className="h-12 px-10 text-right"
            aria-invalid={!!errors.confirmPassword}
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            aria-label={
              showConfirmPassword
                ? "إخفاء تأكيد كلمة المرور"
                : "إظهار تأكيد كلمة المرور"
            }
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {errors.confirmPassword && (
          <p className="text-xs text-red-500">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {feedback && (
        <p className="text-center text-sm text-red-500">{feedback}</p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 w-full bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
      >
        {isSubmitting ? "جارٍ الحفظ..." : "حفظ"}
      </Button>
    </form>
  );
}
