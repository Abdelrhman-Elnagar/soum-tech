
import { z } from "zod";

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, "يرجى إدخال كلمة المرور الجديدة")
      .min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف"),

    confirmPassword: z
      .string()
      .min(1, "يرجى تأكيد كلمة المرور"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "كلمتا المرور غير متطابقتين",
    path: ["confirmPassword"],
  });

export type ResetPasswordFormValues = z.infer<
  typeof resetPasswordSchema
>;
