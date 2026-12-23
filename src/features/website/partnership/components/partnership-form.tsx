"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, type ControllerRenderProps } from "react-hook-form";

import { Button } from "@/shared/components/shadcn-ui/button";
import { Input } from "@/shared/components/shadcn-ui/input";
import { Label } from "@/shared/components/shadcn-ui/label";
import { cn } from "@/lib/utils";

import { partnershipSchema } from "../schemas/partnership.schema";

import type { PartnershipFormValues } from "../types/partnership.types";

type PartnershipFormProps = {
  onSubmit: (values: PartnershipFormValues) => void;
  onCancel: () => void;
};

/* ---------- Design tokens (من الفيجما) ---------- */
const GOLD = "#EEA820";
const UPLOAD_BLUE = "#1F5BE0"; // قارنه بالـ eyedropper في الفيجما وعدّله لو مختلف

const fields = [
  { name: "fullName", label: "الاسم الكامل", placeholder: "ادخل الاسم الكامل", required: true },
  { name: "identityNumber", label: "رقم الهوية", placeholder: "ادخل رقم الهوية", required: true },
  { name: "phone", label: "رقم الجوال", placeholder: "ادخل رقم الجوال", required: true },
  { name: "companyName", label: "اسم الشركة", placeholder: "ادخل اسم الشركة", required: false },
  { name: "commercialRegisterNumber", label: "رقم السجل التجاري", placeholder: "ادخل رقم السجل التجاري", required: true },
  { name: "email", label: "البريد الإلكتروني", placeholder: "ادخل البريد الإلكتروني", required: true },
  { name: "taxNumber", label: "الرقم الضريبي", placeholder: "ادخل الرقم الضريبي", required: false },
  { name: "falLicenseNumber", label: "رقم رخصة فال للمزادات", placeholder: "ادخل رقم رخصة فال", required: true },
] as const;

const files = [
  { name: "commercialRegisterFile", label: "صورة السجل التجاري" },
  { name: "taxCertificateFile", label: "الشهادة الضريبية" },
  { name: "companyLogo", label: "شعار الشركة" },
] as const;

/* ---------- Small building blocks ---------- */

function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Label htmlFor={htmlFor} className="gap-1 text-sm font-medium text-[#344054]">
      {children}
      {required && <span className="text-red-500">*</span>}
    </Label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-red-500">{message}</p>;
}

function FileField({
  label,
  field,
  error,
}: {
  label: string;
  field: ControllerRenderProps<
    PartnershipFormValues,
    "commercialRegisterFile" | "taxCertificateFile" | "companyLogo"
  >;
  error?: string;
}) {
  return (
    <div className="space-y-2">
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>

      <label className="flex h-11 cursor-pointer items-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50 focus-within:ring-2 focus-within:ring-[#EEA820]/50">
        <span
          className={cn(
            "flex-1 truncate px-3 text-sm",
            field.value ? "text-gray-800" : "text-gray-400",
          )}
        >
          {field.value?.name ?? label}
        </span>

        <span
          className="flex h-full items-center px-6 text-xs font-medium text-white"
          style={{ backgroundColor: UPLOAD_BLUE }}
        >
          تحميل الملف
        </span>

        <input
          id={field.name}
          name={field.name}
          ref={field.ref}
          type="file"
          className="sr-only"
          onBlur={field.onBlur}
          onChange={(event) => field.onChange(event.target.files?.[0] ?? null)}
        />
      </label>

      <FieldError message={error} />
    </div>
  );
}

/* ---------- Form ---------- */

export function PartnershipForm({ onSubmit, onCancel }: PartnershipFormProps) {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PartnershipFormValues>({
    resolver: zodResolver(partnershipSchema),
    defaultValues: {
      fullName: "",
      identityNumber: "",
      phone: "",
      companyName: "",
      commercialRegisterNumber: "",
      email: "",
      taxNumber: "",
      falLicenseNumber: "",
      commercialRegisterFile: null,
      taxCertificateFile: null,
      companyLogo: null,
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4"
      dir="rtl"
    >
      {fields.map((field) => {
        const error = errors[field.name]?.message;

        return (
          <div key={field.name} className="space-y-2">
            <FieldLabel htmlFor={field.name} required={field.required}>
              {field.label}
            </FieldLabel>

            <Input
              id={field.name}
              placeholder={field.placeholder}
              aria-invalid={!!error}
              className="h-11 border-gray-200 bg-gray-50 px-3 text-sm placeholder:text-gray-400 focus-visible:border-[#EEA820] focus-visible:ring-[#EEA820]/30"
              {...register(field.name)}
            />

            <FieldError message={error} />
          </div>
        );
      })}

      {files.map((file) => (
        <Controller
          key={file.name}
          name={file.name}
          control={control}
          render={({ field, fieldState }) => (
            <FileField
              label={file.label}
              field={field}
              error={fieldState.error?.message}
            />
          )}
        />
      ))}

      {/* في RTL: justify-end = ناحية الشمال، و"إلغاء" يمين "تأكيد" زي الفيجما */}
      <div className="flex justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="h-10 min-w-32 border-[#EEA820] bg-white px-6 text-sm font-medium text-[#101D3A] hover:bg-amber-50"
        >
          إلغاء
        </Button>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-10 min-w-32 px-6 text-sm font-semibold text-white hover:opacity-90"
          style={{ backgroundColor: GOLD }}
        >
          {isSubmitting ? "جاري الإرسال..." : "تأكيد"}
        </Button>
      </div>
    </form>
  );
}