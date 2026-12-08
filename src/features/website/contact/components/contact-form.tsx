"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

import { validateContactForm } from "../schemas/contact.schema";
import { submitContactForm } from "../services/contact.service";
import type {
  ContactFormErrors,
  ContactFormValues,
} from "../types/contact.types";

type Status = "idle" | "submitting" | "success" | "error";

const initialValues: ContactFormValues = { name: "", email: "", message: "" };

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
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status !== "submitting") setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");

    try {
      await submitContactForm(values);
      setValues(initialValues);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-xl border border-gray-100 bg-white p-6 shadow-[0_2px_14px_rgba(16,29,58,0.06)] sm:p-8"
    >
      <Field id="contact-name" label="الاسم" error={errors.name}>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          placeholder="ادخل الاسم"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={`${inputClass(Boolean(errors.name))} h-14`}
        />
      </Field>

      <Field id="contact-email" label="البريد الالكتروني" error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          dir="auto"
          value={values.email}
          onChange={handleChange}
          placeholder="ادخل البريد الالكتروني"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={`${inputClass(Boolean(errors.email))} h-14`}
        />
      </Field>

      <Field id="contact-message" label="الرسالة" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          value={values.message}
          onChange={handleChange}
          placeholder="اكتب الرسالة هنا"
          rows={8}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${inputClass(Boolean(errors.message))} resize-none py-4`}
        />
      </Field>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="h-14 w-full rounded-lg bg-[#EEA820] text-sm font-semibold text-white transition-colors hover:bg-[#d9930c] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "جاري الارسال..." : "ارسال"}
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