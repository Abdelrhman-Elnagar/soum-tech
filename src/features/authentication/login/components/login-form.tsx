
"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  loginSchema,
  type LoginFormValues,
} from "../schemas/login.schema";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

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

  const onSubmit = async (values: LoginFormValues) => {
    console.log("Login form values:", values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
            {...register("identifier")}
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
            {...register("password")}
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
          className="text-xs text-[#1E66F2] font-medium hover:underline "
        >
          نسيت كلمة المرور؟
        </Link>
      </div>

<div className="flex gap-3">
  {/* Submit */}
  <Button
    type="submit"
    disabled={isSubmitting}
  className="h-12 flex-1 bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
  >
    {isSubmitting ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
  </Button>

  {/* Nafath */}
  <Button
    type="button"
    variant="outline"
  className="h-12 flex-1 border-[#EEA820] bg-transparent text-base text-[#EEA820] hover:bg-orange-50 hover:text-[#EEA820]"
  >
    الدخول عبر نفاذ
  </Button>
</div>
    </form>
  );
}
