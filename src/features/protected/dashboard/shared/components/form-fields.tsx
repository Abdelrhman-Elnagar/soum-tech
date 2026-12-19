"use client";

import { useRef, type ReactNode } from "react";
import { ChevronDown, ImageIcon, X } from "lucide-react";

import { cn } from "@/lib/utils";

import type { ImageItem } from "../types/form.types";

export const inputClass =
  "h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm text-[#101D3A] outline-none transition-shadow placeholder:text-gray-400 focus:ring-2 focus:ring-[#EEA820]/50 aria-[invalid=true]:border-[#E5372E] read-only:text-gray-500";

const labelClass = "mb-2 block text-sm font-medium text-[#101D3A]";

type FieldProps = {
  id: string;
  label: ReactNode;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
};

/** Label (+ red * when required) above the control, error message below it. */
export function Field({
  id,
  label,
  required,
  error,
  className,
  children,
}: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="ms-1 text-[#E5482D]">*</span>}
      </label>

      {children}

      {error && (
        <p role="alert" className="mt-1.5 text-xs text-[#E5372E]">
          {error}
        </p>
      )}
    </div>
  );
}

type TextFieldProps = {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  type?: "text" | "number" | "url" | "date" | "datetime-local";
  placeholder?: string;
  className?: string;
};

export function TextField({
  id,
  label,
  value,
  onChange,
  required,
  error,
  type = "text",
  placeholder,
  className,
}: TextFieldProps) {
  const isLtr = type !== "text";

  return (
    <Field
      id={id}
      label={label}
      required={required}
      error={error}
      className={className}
    >
      <input
        id={id}
        type={type}
        value={value}
        min={type === "number" ? 0 : undefined}
        step={type === "number" ? "any" : undefined}
        dir={isLtr ? "ltr" : "auto"}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={cn(inputClass, isLtr && "text-end")}
      />
    </Field>
  );
}

type TextAreaFieldProps = Omit<TextFieldProps, "type"> & { rows?: number };

export function TextAreaField({
  id,
  label,
  value,
  onChange,
  required,
  error,
  placeholder,
  className,
  rows = 5,
}: TextAreaFieldProps) {
  return (
    <Field
      id={id}
      label={label}
      required={required}
      error={error}
      className={className}
    >
      <textarea
        id={id}
        value={value}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm leading-7 text-[#101D3A] outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#EEA820]/50 aria-[invalid=true]:border-[#E5372E]"
      />
    </Field>
  );
}

/** The blue "تحميل الملف" button sits on the left, the file name on the right. */
function FilePickerShell({
  htmlFor,
  text,
  hasValue,
  invalid,
  children,
}: {
  htmlFor: string;
  text: string;
  hasValue: boolean;
  invalid?: boolean;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "flex h-12 cursor-pointer items-center overflow-hidden rounded-lg border bg-gray-50 focus-within:ring-2 focus-within:ring-[#EEA820]/50",
        invalid ? "border-[#E5372E]" : "border-gray-200",
      )}
    >
      <span
        className={cn(
          "flex-1 truncate px-4 text-sm",
          hasValue ? "text-gray-800" : "text-gray-400",
        )}
      >
        {text}
      </span>

      <span className="flex h-full items-center bg-[#1F5BE0] px-6 text-xs font-medium text-white">
        تحميل الملف
      </span>

      {children}
    </label>
  );
}

type FilePickerFieldProps = {
  id: string;
  label: ReactNode;
  fileName: string | null;
  onChange: (file: File | null) => void;
  placeholder?: string;
  accept?: string;
  required?: boolean;
  error?: string;
  className?: string;
};

export function FilePickerField({
  id,
  label,
  fileName,
  onChange,
  placeholder = "ادخل الملف",
  accept,
  required,
  error,
  className,
}: FilePickerFieldProps) {
  return (
    <Field
      id={id}
      label={label}
      required={required}
      error={error}
      className={className}
    >
      <FilePickerShell
        htmlFor={id}
        text={fileName ?? placeholder}
        hasValue={Boolean(fileName)}
        invalid={Boolean(error)}
      >
        <input
          id={id}
          type="file"
          accept={accept}
          className="sr-only"
          onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        />
      </FilePickerShell>
    </Field>
  );
}

type ImagePickerFieldProps = {
  id: string;
  label: ReactNode;
  items: ImageItem[];
  onAdd: (files: File[]) => void;
  onRemove: (id: string) => void;
  multiple?: boolean;
  placeholder?: string;
  required?: boolean;
  error?: string;
  className?: string;
};

/** File picker + thumbnails (each with a remove button) under it. */
export function ImagePickerField({
  id,
  label,
  items,
  onAdd,
  onRemove,
  multiple,
  placeholder = "اسم الصورة",
  required,
  error,
  className,
}: ImagePickerFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Field
      id={id}
      label={label}
      required={required}
      error={error}
      className={className}
    >
      <FilePickerShell
        htmlFor={id}
        text={items.length ? items.map((item) => item.name).join("، ") : placeholder}
        hasValue={items.length > 0}
        invalid={Boolean(error)}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept="image/*"
          multiple={multiple}
          className="sr-only"
          onChange={(event) => {
            onAdd(Array.from(event.target.files ?? []));
            // allow picking the same file again after removing it
            if (inputRef.current) inputRef.current.value = "";
          }}
        />
      </FilePickerShell>

      {items.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="relative h-16 w-24 overflow-hidden rounded-md bg-gray-100"
            >
              {item.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt={item.name}
                  className="size-full object-cover"
                />
              ) : (
                <span className="flex size-full items-center justify-center text-gray-400">
                  <ImageIcon size={22} />
                </span>
              )}

              <button
                type="button"
                aria-label={`حذف ${item.name}`}
                onClick={() => onRemove(item.id)}
                className="absolute end-1 top-1 flex size-4 items-center justify-center rounded-full bg-[#E5372E] text-white"
              >
                <X size={10} strokeWidth={3} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Field>
  );
}

type SelectFieldProps = {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder?: string;
  required?: boolean;
  error?: string;
  className?: string;
};

/** Native select (keyboard + mobile friendly) with the chevron on the left, same as the Figma. */
export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = "اختر",
  required,
  error,
  className,
}: SelectFieldProps) {
  return (
    <Field id={id} label={label} required={required} error={error} className={className}>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          className={cn(
            inputClass,
            "appearance-none pe-4 ps-10",
            !value && "text-gray-400",
          )}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-[#101D3A]">
              {option}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute start-auto end-4 top-1/2 -translate-y-1/2 text-gray-500"
        />
      </div>
    </Field>
  );
}

type RadioGroupFieldProps<T extends string> = {
  name: string;
  legend: ReactNode;
  value: T | "";
  onChange: (value: T) => void;
  options: ReadonlyArray<{ value: T; label: string }>;
  required?: boolean;
  error?: string;
  className?: string;
};

/** A "yes / no" style question; the first option sits on the right in RTL. */
export function RadioGroupField<T extends string>({
  name,
  legend,
  value,
  onChange,
  options,
  required,
  error,
  className,
}: RadioGroupFieldProps<T>) {
  return (
    <fieldset className={className}>
      <legend className="mb-3 text-sm font-medium text-[#101D3A]">
        {legend}
        {required && <span className="ms-1 text-[#E5482D]">*</span>}
      </legend>

      <div className="flex items-center gap-8">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-center gap-2 text-sm text-[#101D3A]"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="size-5 cursor-pointer accent-[#E5482D]"
            />
            {option.label}
          </label>
        ))}
      </div>

      {error && (
        <p role="alert" className="mt-1.5 text-xs text-[#E5372E]">
          {error}
        </p>
      )}
    </fieldset>
  );
}
