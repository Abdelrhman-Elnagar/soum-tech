
import { z } from "zod";

export const completeRegistrationSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(1, "يرجى إدخال الاسم الأول"),

    secondName: z
      .string()
      .trim()
      .min(1, "يرجى إدخال الاسم الثاني"),

    grandfatherName: z
      .string()
      .trim()
      .min(1, "يرجى إدخال اسم الجد"),

    familyName: z
      .string()
      .trim()
      .min(1, "يرجى إدخال اسم العائلة"),

    identityNumber: z
      .string()
      .trim()
      .regex(
        /^[12]\d{9}$/,
        "رقم الهوية أو الإقامة يجب أن يتكون من 10 أرقام ويبدأ بـ 1 أو 2",
      ),

    dateOfBirth: z
      .string()
      .min(1, "يرجى إدخال تاريخ الميلاد")
      .refine(
        (value) => {
          const date = new Date(`${value}T00:00:00`);
          return (
            !Number.isNaN(date.getTime()) &&
            date.toISOString().slice(0, 10) === value &&
            date <= new Date()
          );
        },
        "يرجى إدخال تاريخ ميلاد صحيح",
      ),

    phone: z
      .string()
      .trim()
      .min(1, "يرجى إدخال رقم الجوال")
      .refine(
        (value) => {
          const normalized = value.replace(/[\s()-]/g, "");
          return /^(05\d{8}|\+9665\d{8})$/.test(normalized);
        },
        "يرجى إدخال رقم جوال سعودي صحيح",
      ),

    email: z
      .string()
      .trim()
      .min(1, "يرجى إدخال البريد الإلكتروني")
      .pipe(z.email("يرجى إدخال بريد إلكتروني صحيح")),

    password: z
      .string()
      .min(1, "يرجى إدخال كلمة المرور")
      .min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف"),

    confirmPassword: z
      .string()
      .min(1, "يرجى تأكيد كلمة المرور"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "كلمتا المرور غير متطابقتين",
    path: ["confirmPassword"],
  });

export type CompleteRegistrationFormValues = z.infer<
  typeof completeRegistrationSchema
>;
