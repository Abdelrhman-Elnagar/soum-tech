
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "../schemas/forgot-password.schema";

export function ForgotPasswordForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      identifier: "",
    },
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    // Password recovery service will be connected here.
    console.log(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="identifier">البريد الإلكتروني أو رقم الجوال</Label>

        <div className="relative">
            <Mail
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />

          <Input
            id="identifier"
            type="text"
            placeholder="ادخل البريد الإلكتروني أو رقم الجوال"
            autoComplete="username"
            {...register("identifier")}
            className="h-12 pr-10 text-right"
            aria-invalid={!!errors.identifier}
          />

        </div>

        {errors.identifier && (
          <p className="text-xs text-red-500">
            {errors.identifier.message}
          </p>
        )}
      </div>

      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 flex-1 bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
        >
          استمرار
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/login")}
          className="h-12 flex-1 border-[#EEA820] bg-transparent text-base text-[#EEA820] hover:bg-orange-50 hover:text-[#EEA820]"
        >
          <ArrowRight size={18} />
          رجوع
        </Button>
      </div>
    </form>
  );
}
