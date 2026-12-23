import { z } from "zod";

const requiredText = (message: string) => z.string().trim().min(1, message);

export const partnershipSchema = z.object({
  fullName: requiredText("الاسم الكامل مطلوب"),
  identityNumber: requiredText("رقم الهوية مطلوب"),
  phone: requiredText("رقم الجوال مطلوب"),
  companyName: z.string().trim(),
  commercialRegisterNumber: requiredText("رقم السجل التجاري مطلوب"),
  email: requiredText("البريد الإلكتروني مطلوب").email("البريد الإلكتروني غير صحيح"),
  taxNumber: z.string().trim(),
  falLicenseNumber: requiredText("رقم رخصة فال مطلوب"),
  commercialRegisterFile: z.file().nullable(),
  taxCertificateFile: z.file().nullable(),
  companyLogo: z.file().nullable(),
});