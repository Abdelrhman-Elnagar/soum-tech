
import { z } from "zod";

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, "يرجى إدخال البريد الإلكتروني أو رقم الجوال"),

  password: z
    .string()
    .min(1, "يرجى إدخال كلمة المرور")
    .min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
