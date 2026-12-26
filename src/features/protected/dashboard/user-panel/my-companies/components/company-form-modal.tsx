"use client";

import { useState } from "react";

import {
  DashboardModal,
  DashboardModalActions,
} from "../../../shared/components/dashboard-modal";
import { FilePickerField, TextField } from "../../../shared/components/form-fields";

import type { Company, CompanyFormValues } from "../types/companies.types";

type Errors = Partial<Record<keyof CompanyFormValues, string>>;

export function CompanyFormModal({
  company,
  isLoading,
  onSubmit,
  onCancel,
}: {
  /** undefined = إضافة */
  company?: Company;
  isLoading: boolean;
  onSubmit: (values: CompanyFormValues) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<CompanyFormValues>({
    name: company?.name ?? "",
    phone: company?.phone ?? "",
    email: company?.email ?? "",
    registrationNumber: company?.registrationNumber ?? "",
    logo: null,
  });
  const [errors, setErrors] = useState<Errors>({});

  const update = <K extends keyof CompanyFormValues>(key: K, value: CompanyFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = () => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "ادخل اسم الشركة";
    if (!/^\+?\d{9,15}$/.test(values.phone.trim())) next.phone = "ادخل رقم جوال صحيح";
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) next.email = "ادخل ايميل صحيح";
    if (!/^\d{10}$/.test(values.registrationNumber.trim()))
      next.registrationNumber = "السجل التجاري 10 أرقام";
    if (!company && !values.logo) next.logo = "أرفق شعار الشركة";

    setErrors(next);
    if (Object.keys(next).length === 0) onSubmit(values);
  };

  return (
    <DashboardModal
      titleId="company-form-title"
      title={company ? "تعديل الشركة" : "إضافة شركة جديدة"}
      widthClass="max-w-3xl"
      isLoading={isLoading}
      onCancel={onCancel}
    >
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <TextField id="company-name" label="الاسم" placeholder="ادخل الاسم"
          value={values.name} error={errors.name} onChange={(v) => update("name", v)} />
        <TextField id="company-phone" label="رقم الجوال" placeholder="ادخل رقم الجوال"
          value={values.phone} error={errors.phone} onChange={(v) => update("phone", v)} />
        <TextField id="company-email" label="الايميل" placeholder="ادخل الايميل"
          value={values.email} error={errors.email} onChange={(v) => update("email", v)} />
        <TextField id="company-registration" label="رقم السجل التجاري"
          placeholder="ادخل رقم السجل التجاري" value={values.registrationNumber}
          error={errors.registrationNumber} onChange={(v) => update("registrationNumber", v)} />
        <FilePickerField id="company-logo" label="شعار الشركة" placeholder="ادخل شعار الشركة"
          accept="image/*" fileName={values.logo?.name ?? null} error={errors.logo}
          onChange={(file) => update("logo", file)} />
      </div>

      <DashboardModalActions
        confirmLabel={company ? "حفظ التعديلات" : "إضافة الشركة"}
        loadingLabel="جاري الحفظ..."
        isLoading={isLoading}
        onConfirm={handleSubmit}
        onCancel={onCancel}
        className="sm:max-w-xs"
      />
    </DashboardModal>
  );
}
