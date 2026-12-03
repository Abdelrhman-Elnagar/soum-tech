
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ArrowRight, CreditCard } from "lucide-react";

import { Button } from "@/shared/components/shadcn-ui/button";
import { Input } from "@/shared/components/shadcn-ui/input";
import { Label } from "@/shared/components/shadcn-ui/label";

import {
  identityVerificationSchema,
  type IdentityVerificationFormValues,
} from "../schemas/identity-verification.schema";
import { createNafathRequest } from "../services/nafath.service";

export function IdentityForm() {
  const router = useRouter();
  const [feedback, setFeedback] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IdentityVerificationFormValues>({
    resolver: zodResolver(identityVerificationSchema),
    defaultValues: {
      identityNumber: "",
    },
  });

  const onSubmit = async (values: IdentityVerificationFormValues) => {
    setFeedback(null);

    try {
      const result = await createNafathRequest(values);

      if (!result.success) {
        setFeedback(result.message);
        return;
      }

      router.push("/register/nafath/verify");
    } catch {
      setFeedback("حدث خطأ أثناء إرسال طلب التحقق، حاول مرة أخرى");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="identityNumber">
          رقم بطاقة الأحوال أو الإقامة
        </Label>

        <div className="relative">
          <CreditCard
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />

          <Input
            id="identityNumber"
            type="text"
            inputMode="numeric"
            placeholder="أدخل رقم الهوية أو الإقامة"
            autoComplete="off"
            maxLength={10}
            {...register("identityNumber")}
            className="h-12 pr-10 text-right"
            aria-invalid={!!errors.identityNumber}
          />
        </div>

        {errors.identityNumber && (
          <p className="text-xs text-red-500">
            {errors.identityNumber.message}
          </p>
        )}
      </div>

      {feedback && (
        <p className="text-center text-sm text-red-500">{feedback}</p>
      )}

      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 flex-1 bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
        >
          {isSubmitting ? "جارٍ الإرسال..." : "التالي"}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          className="h-12 flex-1 border-[#EEA820] bg-transparent text-base text-[#EEA820] hover:bg-orange-50 hover:text-[#EEA820]"
        >
          <ArrowRight size={18} />
          الرجوع
        </Button>
      </div>
    </form>
  );
}
