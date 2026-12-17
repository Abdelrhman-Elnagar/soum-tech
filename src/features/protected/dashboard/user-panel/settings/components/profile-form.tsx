"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

import { cn } from "@/lib/utils";

import { updateProfile } from "../services/profile.service";
import { hasProfileErrors, validateProfile } from "../utils/profile-validation";

import { ProfileHero } from "./profile-hero";

import type {
  ProfileErrors,
  ProfileFormState,
  UserProfile,
} from "../types/profile.types";

type ProfileFormProps = {
  profile: UserProfile;
};

type SaveStatus = "idle" | "saving" | "saved" | "error";

type FieldConfig = {
  name: keyof ProfileFormState;
  label: string;
  type?: "text" | "email" | "password";
  /** latin text / numbers: typed left-to-right, but aligned right like the Figma */
  ltr?: boolean;
  autoComplete?: string;
  inputMode?: "numeric";
  placeholder?: string;
};

// Each inner array is one row (first field on the right in RTL), same as the Figma.
const rows: FieldConfig[][] = [
  [
    { name: "email", label: "البريد الإلكتروني", type: "email", ltr: true, autoComplete: "email" },
    {
      name: "password",
      label: "كلمة المرور",
      type: "password",
      ltr: true,
      autoComplete: "new-password",
      placeholder: "اتركها فارغة للإبقاء على الحالية",
    },
  ],
  [
    { name: "firstName", label: "الاسم الاول", autoComplete: "given-name" },
    { name: "secondName", label: "الاسم الثاني", autoComplete: "family-name" },
  ],
  [
    { name: "postalCode", label: "رقم البريد", ltr: true, inputMode: "numeric", autoComplete: "postal-code" },
    { name: "auctionCode", label: "كود المزاد", ltr: true, inputMode: "numeric" },
  ],
];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB

const inputClass =
  "h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm text-[#101D3A] outline-none transition-colors placeholder:text-gray-400 focus:border-[#EEA820] focus:bg-amber-50 aria-[invalid=true]:border-[#E5372E]";

function toFormState(profile: UserProfile): ProfileFormState {
  return {
    email: profile.email,
    firstName: profile.firstName,
    secondName: profile.secondName,
    postalCode: profile.postalCode,
    auctionCode: profile.auctionCode,
    password: "",
  };
}

export function ProfileForm({ profile }: ProfileFormProps) {
  const router = useRouter();

  const [form, setForm] = useState(() => toFormState(profile));
  // the last saved values - used to know if anything changed
  const [baseline, setBaseline] = useState(form);
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [status, setStatus] = useState<SaveStatus>("idle");
  const [showPassword, setShowPassword] = useState(false);

  // Images: shown right away (blob preview), uploaded with the save button
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl);
  const [coverUrl, setCoverUrl] = useState(profile.coverUrl);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);

  const previewUrls = useRef<string[]>([]);
  useEffect(() => {
    const urls = previewUrls.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const isDirty =
    avatarFile !== null ||
    coverFile !== null ||
    (Object.keys(form) as Array<keyof ProfileFormState>).some(
      (key) => form[key] !== baseline[key],
    );

  const setField = (name: keyof ProfileFormState, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setStatus("idle");
  };

  const pickImage = (kind: "avatar" | "cover", file: File) => {
    if (!file.type.startsWith("image/") || file.size > MAX_IMAGE_SIZE) {
      setImageError("اختر صورة بصيغة صحيحة وبحجم لا يتجاوز 5 ميجابايت");
      return;
    }

    const url = URL.createObjectURL(file);
    previewUrls.current.push(url);

    setImageError(null);
    setStatus("idle");

    if (kind === "avatar") {
      setAvatarUrl(url);
      setAvatarFile(file);
    } else {
      setCoverUrl(url);
      setCoverFile(file);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validateProfile(form);
    setErrors(found);
    if (hasProfileErrors(found)) return;

    setStatus("saving");
    try {
      const response = await updateProfile({
        ...form,
        email: form.email.trim(),
        firstName: form.firstName.trim(),
        secondName: form.secondName.trim(),
        postalCode: form.postalCode.trim(),
        auctionCode: form.auctionCode.trim(),
        avatar: avatarFile,
        cover: coverFile,
      });

      if (!response.success) {
        setStatus("error");
        return;
      }

      const saved = { ...form, password: "" };
      setForm(saved);
      setBaseline(saved);
      setAvatarFile(null);
      setCoverFile(null);
      setStatus("saved");
      router.refresh(); // so the header shows the new name / avatar
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <ProfileHero
        coverUrl={coverUrl}
        avatarUrl={avatarUrl}
        onPickCover={(file) => pickImage("cover", file)}
        onPickAvatar={(file) => pickImage("avatar", file)}
      />

      {imageError && (
        <p role="alert" className="mb-4 px-2 text-sm text-[#E5372E]">
          {imageError}
        </p>
      )}

      <div className="rounded-2xl bg-white shadow-sm">
        {rows.map((row, index) => (
          <div
            key={index}
            className="grid gap-x-12 gap-y-6 border-b border-gray-100 px-6 py-6 sm:px-8 lg:grid-cols-2"
          >
            {row.map((field) => (
              <ProfileField
                key={field.name}
                field={field}
                value={form[field.name]}
                error={errors[field.name]}
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword((prev) => !prev)}
                onChange={(value) => setField(field.name, value)}
              />
            ))}
          </div>
        ))}

        {/* Save sits on the left (the end side in RTL), same as the Figma */}
        <div className="flex items-center justify-end gap-4 px-6 py-6 sm:px-8">
          <p
            role="status"
            className={cn(
              "text-sm",
              status === "saved" && "text-[#12A150]",
              status === "error" && "text-[#E5372E]",
            )}
          >
            {status === "saved" && "تم حفظ التغييرات"}
            {status === "error" && "تعذر حفظ التغييرات، حاول مرة أخرى"}
          </p>

          <button
            type="submit"
            disabled={!isDirty || status === "saving"}
            className="h-10 min-w-24 rounded-md bg-[#EEA820] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {status === "saving" ? "جاري الحفظ..." : "حفظ"}
          </button>
        </div>
      </div>
    </form>
  );
}

type ProfileFieldProps = {
  field: FieldConfig;
  value: string;
  error?: string;
  showPassword: boolean;
  onTogglePassword: () => void;
  onChange: (value: string) => void;
};

function ProfileField({
  field,
  value,
  error,
  showPassword,
  onTogglePassword,
  onChange,
}: ProfileFieldProps) {
  const { name, label, type = "text", ltr, autoComplete, inputMode, placeholder } = field;
  const id = `profile-${name}`;
  const isPassword = type === "password";

  return (
    <div className="grid items-start gap-x-4 gap-y-2 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
      <label
        htmlFor={id}
        className="flex min-h-12 items-center text-sm font-semibold text-[#101D3A]"
      >
        {label}
      </label>

      <div>
        <div className="relative">
          <input
            id={id}
            type={isPassword && showPassword ? "text" : type}
            value={value}
            dir={ltr ? "ltr" : "auto"}
            inputMode={inputMode}
            autoComplete={autoComplete}
            placeholder={placeholder}
            aria-invalid={Boolean(error)}
            onChange={(event) => onChange(event.target.value)}
            className={cn(inputClass, ltr && "text-right", isPassword && "pl-11")}
          />

          {isPassword && (
            <button
              type="button"
              aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              onClick={onTogglePassword}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>

        {error && (
          <p role="alert" className="mt-1.5 text-xs text-[#E5372E]">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
