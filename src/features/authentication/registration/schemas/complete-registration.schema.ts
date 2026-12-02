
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
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

      if (!match) return false;

      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);

      const date = new Date(Date.UTC(year, month - 1, day));

      const isValidDate =
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day;

      if (!isValidDate) return false;

      const today = new Date();

      const todayDate = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate(),
      );

      return date.getTime() <= todayDate;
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
