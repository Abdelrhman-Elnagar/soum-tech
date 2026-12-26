"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import {
  DashboardModal,
  DashboardModalActions,
} from "../../../shared/components/dashboard-modal";
import { TextField } from "../../../shared/components/form-fields";

import type { CompanyMember, MemberFormValues, MemberRole } from "../types/companies.types";

export const roleLabels: Record<MemberRole, string> = { manager: "مدير", delegate: "مفوض" };

export function MemberFormModal({
  member,
  isLoading,
  onSubmit,
  onCancel,
}: {
  /** undefined = إضافة */
  member?: CompanyMember;
  isLoading: boolean;
  onSubmit: (values: MemberFormValues) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<MemberFormValues>({
    name: member?.name ?? "",
    email: member?.email ?? "",
    phone: member?.phone ?? "",
    role: member?.role ?? "delegate",
  });
  const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "phone", string>>>({});
  const label = member ? "تعديل المستخدم" : "إضافة مستخدم";

  const update = (key: keyof MemberFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = () => {
    const trimmed = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    };
    const next: typeof errors = {};
    if (!trimmed.name) next.name = "ادخل اسم المستخدم";
    if (!/^\S+@\S+\.\S+$/.test(trimmed.email)) next.email = "ادخل ايميل صحيح";
    if (!/^\+?[\d-]{9,18}$/.test(trimmed.phone)) next.phone = "ادخل رقم جوال صحيح";

    setErrors(next);
    if (Object.keys(next).length === 0) onSubmit(trimmed);
  };

  return (
    <DashboardModal titleId="member-form-title" title={label} isLoading={isLoading} onCancel={onCancel}>
      <div className="mt-8 space-y-5">
        <TextField id="member-name" label="اسم المستخدم" placeholder="ادخل الاسم"
          value={values.name} error={errors.name} onChange={(v) => update("name", v)} />
        <TextField id="member-email" label="البريد الالكتروني" placeholder="ادخل الايميل"
          value={values.email} error={errors.email} onChange={(v) => update("email", v)} />
        <TextField id="member-phone" label="رقم الجوال" placeholder="ادخل رقم الجوال"
          value={values.phone} error={errors.phone} onChange={(v) => update("phone", v)} />
      </div>

      <fieldset className="mt-6">
        <legend className="mb-2 text-sm font-medium text-[#101D3A]">الصلاحيات</legend>
        <div className="grid grid-cols-2 gap-3">
          {(Object.keys(roleLabels) as MemberRole[]).map((key) => (
            <label
              key={key}
              className={cn(
                "flex h-12 cursor-pointer items-center justify-center rounded-lg border text-sm focus-within:ring-2 focus-within:ring-[#EEA820]/50",
                values.role === key
                  ? "border-[#E5482D] bg-[#E5482D]/10 font-bold text-[#E5482D]"
                  : "border-gray-300 text-gray-500",
              )}
            >
              <input type="radio" name="member-role" className="sr-only"
                checked={values.role === key} onChange={() => update("role", key)} />
              {roleLabels[key]}
            </label>
          ))}
        </div>
      </fieldset>

      <DashboardModalActions confirmLabel={label} loadingLabel="جاري الحفظ..." isLoading={isLoading}
        onConfirm={handleSubmit} onCancel={onCancel} />
    </DashboardModal>
  );
}
