
import { z } from "zod";

export const identityVerificationSchema = z.object({
  identityNumber: z
    .string()
    .trim()
    .min(1, "يرجى إدخال رقم الهوية أو الإقامة")
    .regex(
      /^[12]\d{9}$/,
      "رقم الهوية أو الإقامة يجب أن يتكون من 10 أرقام ويبدأ بـ 1 أو 2",
    ),
});

export type IdentityVerificationFormValues = z.infer<
  typeof identityVerificationSchema
>;
