
import { z } from "zod";

export const forgotPasswordSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, "يرجى إدخال البريد الإلكتروني أو رقم الجوال")
    .refine(
      (value) => {
        const isEmail = z.email().safeParse(value).success;

        const normalizedPhone = value.replace(/[\s()-]/g, "");
        const isPhone = /^\+?[0-9]{8,15}$/.test(normalizedPhone);

        return isEmail || isPhone;
      },
      "يرجى إدخال بريد إلكتروني أو رقم جوال صحيح",
    ),
});

export type ForgotPasswordFormValues = z.infer<
  typeof forgotPasswordSchema
>;
