import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "من فضلك أدخل الاسم"),
  email: z
    .string()
    .trim()
    .min(1, "من فضلك أدخل البريد الالكتروني")
    .email("البريد الالكتروني غير صحيح"),
  message: z
    .string()
    .trim()
    .min(10, "الرسالة قصيرة جدًا (10 أحرف على الأقل)"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;