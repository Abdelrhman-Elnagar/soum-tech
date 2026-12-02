
import { z } from "zod";

export const otpSchema = z.object({
  otp: z
    .string()
    .trim()
    .min(1, "يرجى إدخال رمز التحقق")
    .length(4, "رمز التحقق يجب أن يتكون من 4 أرقام")
    .regex(/^\d{4}$/, "رمز التحقق يجب أن يتكون من أرقام فقط"),
});

export type OtpFormValues = z.infer<typeof otpSchema>;
