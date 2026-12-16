"use client";

import { useState } from "react";

import {
  UserModalActions,
  UserModalShell,
  fieldInputClass,
  fieldLabelClass,
} from "./user-modal-shell";

import type { User, UserFormValues } from "../types/users.types";

type EditUserModalProps = {
  user: User;
  isLoading: boolean;
  onConfirm: (values: UserFormValues) => void;
  onCancel: () => void;
};

// First field sits on the right in RTL, same as the Figma.
const fields: Array<{
  name: keyof UserFormValues;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "tel" | "date";
}> = [
  { name: "firstName", label: "الاسم الاول", placeholder: "ادخل الاسم" },
  { name: "fatherName", label: "اسم الاب", placeholder: "ادخل اسم الاب" },
  { name: "grandfatherName", label: "اسم الجد", placeholder: "ادخل اسم الجد" },
  { name: "familyName", label: "اسم العائلة", placeholder: "ادخل اسم العائلة" },
  {
    name: "nationalId",
    label: "رقم بطاقة الأحوال / الإقامة",
    placeholder: "ادخل رقم الهوية",
  },
  { name: "phone", label: "رقم الجوال", placeholder: "ادخل رقم الجوال", type: "tel" },
  { name: "birthDate", label: "تاريخ الميلاد", placeholder: "", type: "date" },
  { name: "email", label: "الايميل", placeholder: "ادخل الايميل", type: "email" },
];

/**
 * The form starts with the user's current data (the admin edits what is
 * already there). Mount it only while open, keyed by user id, so each
 * opening starts from that user's saved values.
 */
export function EditUserModal({
  user,
  isLoading,
  onConfirm,
  onCancel,
}: EditUserModalProps) {
  const [values, setValues] = useState<UserFormValues>({
    firstName: user.firstName,
    fatherName: user.fatherName,
    grandfatherName: user.grandfatherName,
    familyName: user.familyName,
    phone: user.phone,
    email: user.email,
    nationalId: user.nationalId,
    birthDate: user.birthDate,
  });

  const isValid = Object.values(values).every((value) => value.trim() !== "");

  return (
    <UserModalShell
      titleId="edit-user-title"
      title="تعديل بيانات المستخدم"
      isLoading={isLoading}
      onCancel={onCancel}
      widthClass="max-w-3xl"
    >
      <div className="mt-10 grid gap-x-5 gap-y-5 sm:grid-cols-2">
        {fields.map(({ name, label, placeholder, type = "text" }) => (
          <div key={name}>
            <label htmlFor={`edit-user-${name}`} className={fieldLabelClass}>
              {label}
            </label>
            <input
              id={`edit-user-${name}`}
              type={type}
              value={values[name]}
              dir={type === "text" ? "auto" : "ltr"}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, [name]: event.target.value }))
              }
              placeholder={placeholder}
              className={`${fieldInputClass} ${type === "text" ? "" : "text-end"}`}
            />
          </div>
        ))}
      </div>

      <UserModalActions
        confirmLabel="تعديل"
        loadingLabel="جاري الحفظ..."
        isLoading={isLoading}
        confirmDisabled={!isValid}
        onConfirm={() =>
          onConfirm(
            Object.fromEntries(
              Object.entries(values).map(([key, value]) => [key, value.trim()]),
            ) as UserFormValues,
          )
        }
        onCancel={onCancel}
        className="justify-end"
      />
    </UserModalShell>
  );
}