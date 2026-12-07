
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/shared/components/shadcn-ui/button";
import { Input } from "@/shared/components/shadcn-ui/input";
import { Label } from "@/shared/components/shadcn-ui/label";

import { Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";

import {
  loginSchema,
  type LoginFormValues,
} from "../schemas/login.schema";

import { loginService } from "../services/login.service";

type LoginFeedback = {
  success: boolean;
  message: string;
};

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState<LoginFeedback | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const router = useRouter();

  const onSubmit = async (values: LoginFormValues) => {
    setFeedback(null);

    const result = await loginService(values);

    setFeedback({
      success: result.success,
      message: result.message,
    });

    if (result.success) {
      router.push("/")
    }
    
    // if (result.success) {
    //   setTimeout(() => {
    //   router.push("/")
    //   }, 2000)
    // }

  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
      noValidate
    >
      {/* Email or phone */}
      <div className="space-y-2">
        <Label htmlFor="identifier">
          البريد الإلكتروني أو رقم الجوال
        </Label>

        <div className="relative">
          <UserRound
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <Input
            id="identifier"
            type="text"
            placeholder="أدخل البريد الإلكتروني أو رقم الجوال"
            autoComplete="username"
            aria-invalid={!!errors.identifier}
            className="h-12 pr-10 text-right"
            {...register("identifier", {
              onChange: () => setFeedback(null),
            })}
          />
        </div>

        {errors.identifier && (
          <p className="text-sm text-destructive" role="alert">
            {errors.identifier.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label htmlFor="password">كلمة المرور</Label>

        <div className="relative">
          <LockKeyhole
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="أدخل كلمة المرور"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            className="h-12 px-10 text-right"
            {...register("password", {
              onChange: () => setFeedback(null),
            })}
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={
              showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {errors.password && (
          <p className="text-sm text-destructive" role="alert">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Forgot password */}
      <div className="flex -mt-2">
        <Link
          href="/forgot-password"
          className="text-xs font-medium text-[#1E66F2] hover:underline"
        >
          نسيت كلمة المرور؟
        </Link>
      </div>

      {/* Login feedback */}
      {feedback && (
        <div
          role={feedback.success ? "status" : "alert"}
          className={`rounded-lg px-4 py-3 text-sm ${
            feedback.success
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 flex-1 bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
        >
          {isSubmitting ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
        </Button>
        
      <Button
  asChild
  variant="outline"
  className="h-12 flex-1 border-[#EEA820] bg-transparent text-base text-[#EEA820] hover:bg-orange-50 hover:text-[#EEA820]"
>
  <Link href="/register/nafath">الدخول عبر نفاذ</Link>
</Button>
      </div>
    </form>
  );
}
