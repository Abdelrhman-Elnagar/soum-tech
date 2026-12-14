
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  partnershipSchema,
} from "../schemas/partnership.schema";

import type {
  PartnershipFormValues,
} from "../types/partnership.types";

type PartnershipFormProps = {
  onSubmit: (values: PartnershipFormValues) => void;
  onCancel: () => void;
};

export function PartnershipForm({
  onSubmit,
  onCancel,
}: PartnershipFormProps) {
  const {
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
    },
  });

  const fields = [
    { name: "fullName", label: "الاسم الكامل" },
    { name: "identityNumber", label: "رقم الهوية" },
    { name: "phone", label: "رقم الجوال" },
    { name: "companyName", label: "اسم الشركة" },
    { name: "commercialRegisterNumber", label: "رقم السجل التجاري" },
    { name: "email", label: "البريد الإلكتروني" },
    { name: "taxNumber", label: "الرقم الضريبي" },
    { name: "falLicenseNumber", label: "رقم رخصة فال للمزادات" },
  ] as const;

  const files = [
    {
      name: "commercialRegisterFile",
      label: "صورة السجل التجاري",
    },
    {
      name: "taxCertificateFile",
      label: "الشهادة الضريبية",
    },
    {
      name: "companyLogo",
      label: "شعار الشركة",
    },
  ] as const;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      dir="rtl"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label htmlFor={field.name} className="text-sm font-medium">
              {field.label}
              <span className="text-red-500"> *</span>
            </label>

            <input
              id={field.name}
              {...register(field.name)}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500"
            />

            {errors[field.name] && (
              <p className="text-sm text-red-500">
                {errors[field.name]?.message}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {files.map((file) => (
          <div key={file.name} className="space-y-2">
            <label htmlFor={file.name} className="text-sm font-medium">
              {file.label}
              <span className="text-red-500"> *</span>
            </label>

            <input
              id={file.name}
              type="file"
              {...register(file.name)}
              className="w-full rounded-lg border p-2"
            />

            {errors[file.name] && (
              <p className="text-sm text-red-500">
                {errors[file.name]?.message}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-start gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border px-6 py-2"
        >
          إلغاء
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-amber-500 px-6 py-2 text-white disabled:opacity-50"
        >
          {isSubmitting ? "جاري الإرسال..." : "تأكيد"}
        </button>
      </div>
    </form>
  );
}
