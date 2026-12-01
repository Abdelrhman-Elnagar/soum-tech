
import { z } from "zod";

export const otpSchema = z.object({
  otp: z
    .string()
    .length(4, "يجب إدخال رمز التحقق المكوّن من 4 أرقام")
    .regex(/^\d{4}$/, "رمز التحقق يجب أن يتكون من أرقام فقط"),
});

export type OtpFormValues = z.infer<typeof otpSchema>;