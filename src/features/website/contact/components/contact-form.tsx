"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  contactSchema,
  type ContactFormValues,
} from "../schemas/contact.schema";
import { submitContactForm } from "../services/contact.service";

type Status = "idle" | "success" | "error";

const defaultValues: ContactFormValues = { name: "", email: "", message: "" };

function inputClass(hasError: boolean) {
  return `w-full rounded-lg border bg-white px-4 text-sm text-[#101D3A] outline-none transition-colors placeholder:text-gray-300 focus:border-[#EEA820] ${
    hasError ? "border-red-400" : "border-gray-200"
  }`;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-[#101D3A]">
        {label}
      </label>

      {children}

      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus("idle");

    try {
      await submitContactForm(values);
      reset(defaultValues);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5 rounded-xl border border-gray-100 bg-white p-6 shadow-[0_2px_14px_rgba(16,29,58,0.06)] sm:p-8"
    >
      <Field id="contact-name" label="الاسم" error={errors.name?.message}>
        <input
          id="contact-name"
          type="text"
          placeholder="ادخل الاسم"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={`${inputClass(Boolean(errors.name))} h-14`}
          {...register("name")}
        />
      </Field>

      <Field
        id="contact-email"
        label="البريد الالكتروني"
        error={errors.email?.message}
      >
        <input
          id="contact-email"
          type="email"
          dir="rtl"
          placeholder="ادخل البريد الالكتروني"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={`${inputClass(Boolean(errors.email))} h-14`}
          {...register("email")}
        />
      </Field>

      <Field
        id="contact-message"
        label="الرسالة"
        error={errors.message?.message}
      >
        <textarea
          id="contact-message"
          rows={8}
          placeholder="اكتب الرسالة هنا"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${inputClass(Boolean(errors.message))} resize-none py-4`}
          {...register("message")}
        />
      </Field>

      <button
        type="submit"
        disabled={isSubmitting}
        className="h-14 w-full rounded-lg bg-[#EEA820] text-sm font-semibold text-white transition-colors hover:bg-[#d9930c] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "جاري الارسال..." : "ارسال"}
      </button>

      {status === "success" && (
        <p
          role="status"
          className="rounded-lg bg-green-50 px-4 py-3 text-center text-sm text-green-700"
        >
          تم إرسال رسالتك بنجاح، سنتواصل معك قريبًا.
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-center text-sm text-red-600"
        >
          حدث خطأ أثناء الإرسال، حاول مرة أخرى.
        </p>
      )}
    </form>
  );
}