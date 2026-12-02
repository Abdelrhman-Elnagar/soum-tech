
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  CreditCard,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  completeRegistrationSchema,
  type CompleteRegistrationFormValues,
} from "../schemas/complete-registration.schema";

import { saveRegistrationDraft } from "../services/registration.service";

export function CompleteRegistrationForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CompleteRegistrationFormValues>({
    resolver: zodResolver(completeRegistrationSchema),
    defaultValues: {
      firstName: "",
      secondName: "",
      grandfatherName: "",
      familyName: "",
      identityNumber: "",
      dateOfBirth: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: CompleteRegistrationFormValues) => {
    setFeedback(null);

    try {
      const result = saveRegistrationDraft(values);

      if (!result.success) {
        setFeedback(result.message);
        return;
      }

      router.push("/register/verify-phone");
    } catch {
      setFeedback("حدث خطأ أثناء حفظ بيانات التسجيل، حاول مرة أخرى");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-7"
    >
      {/* Personal Information */}
      <section className="space-y-4">
        <h2 className="border-b border-slate-200 pb-3 text-lg font-bold text-slate-800">
          البيانات الشخصية
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* First Name */}
          <div className="space-y-2">
            <Label htmlFor="firstName">الاسم الأول</Label>
            <Input
              id="firstName"
              placeholder="أدخل الاسم الأول"
              className="h-12 text-right"
              aria-invalid={!!errors.firstName}
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="text-sm text-destructive" role="alert">
                {errors.firstName.message}
              </p>
            )}
          </div>

          {/* Second Name */}
          <div className="space-y-2">
            <Label htmlFor="secondName">الاسم الثاني</Label>
            <Input
              id="secondName"
              placeholder="أدخل الاسم الثاني"
              className="h-12 text-right"
              aria-invalid={!!errors.secondName}
              {...register("secondName")}
            />
            {errors.secondName && (
              <p className="text-sm text-destructive" role="alert">
                {errors.secondName.message}
              </p>
            )}
          </div>

          {/* Grandfather Name */}
          <div className="space-y-2">
            <Label htmlFor="grandfatherName">اسم الجد</Label>
            <Input
              id="grandfatherName"
              placeholder="أدخل اسم الجد"
              className="h-12 text-right"
              aria-invalid={!!errors.grandfatherName}
              {...register("grandfatherName")}
            />
            {errors.grandfatherName && (
              <p className="text-sm text-destructive" role="alert">
                {errors.grandfatherName.message}
              </p>
            )}
          </div>

          {/* Family Name */}
          <div className="space-y-2">
            <Label htmlFor="familyName">اسم العائلة</Label>
            <Input
              id="familyName"
              placeholder="أدخل اسم العائلة"
              className="h-12 text-right"
              aria-invalid={!!errors.familyName}
              {...register("familyName")}
            />
            {errors.familyName && (
              <p className="text-sm text-destructive" role="alert">
                {errors.familyName.message}
              </p>
            )}
          </div>

          {/* Identity Number */}
          <div className="space-y-2">
            <Label htmlFor="identityNumber">رقم الهوية / الإقامة</Label>

            <div className="relative">
              <CreditCard
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <Input
                id="identityNumber"
                inputMode="numeric"
                maxLength={10}
                placeholder="أدخل رقم الهوية"
                className="h-12 pr-10 text-right"
                aria-invalid={!!errors.identityNumber}
                {...register("identityNumber")}
              />
            </div>

            {errors.identityNumber && (
              <p className="text-sm text-destructive" role="alert">
                {errors.identityNumber.message}
              </p>
            )}
          </div>

          {/* Date of Birth */}
          <div className="space-y-2">
            <Label htmlFor="dateOfBirth">تاريخ الميلاد</Label>

            <div className="relative">
              <CalendarDays
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <Input
                id="dateOfBirth"
                type="date"
                className="h-12 pr-10 text-right"
                aria-invalid={!!errors.dateOfBirth}
                {...register("dateOfBirth")}
              />
            </div>

            {errors.dateOfBirth && (
              <p className="text-sm text-destructive" role="alert">
                {errors.dateOfBirth.message}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Account Information */}
      <section className="space-y-4">
        <h2 className="border-b border-slate-200 pb-3 text-lg font-bold text-slate-800">
          بيانات الحساب
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">رقم الجوال</Label>

            <div className="relative">
              <Phone
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                placeholder="05xxxxxxxx"
                autoComplete="tel"
                className="h-12 pr-10 text-right"
                aria-invalid={!!errors.phone}
                {...register("phone")}
              />
            </div>

            {errors.phone && (
              <p className="text-sm text-destructive" role="alert">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">البريد الإلكتروني</Label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <Input
                id="email"
                type="email"
                placeholder="example@email.com"
                autoComplete="email"
                className="h-12 pr-10 text-right"
                aria-invalid={!!errors.email}
                {...register("email")}
              />
            </div>

            {errors.email && (
              <p className="text-sm text-destructive" role="alert">
                {errors.email.message}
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
                autoComplete="new-password"
                placeholder="أدخل كلمة المرور"
                className="h-12 px-10 text-right"
                aria-invalid={!!errors.password}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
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

          {/* Confirm Password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>

            <div className="relative">
              <LockKeyhole
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="أعد إدخال كلمة المرور"
                className="h-12 px-10 text-right"
                aria-invalid={!!errors.confirmPassword}
                {...register("confirmPassword")}
              />
              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword((current) => !current)
                }
                aria-label={
                  showConfirmPassword
                    ? "إخفاء تأكيد كلمة المرور"
                    : "إظهار تأكيد كلمة المرور"
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="text-sm text-destructive" role="alert">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Feedback */}
      {feedback && (
        <p role="alert" className="text-center text-sm text-red-600">
          {feedback}
        </p>
      )}

      {/* Submit */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 w-full bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
      >
        {isSubmitting ? "جارٍ حفظ البيانات..." : "التالي"}
      </Button>
    </form>
  );
}
