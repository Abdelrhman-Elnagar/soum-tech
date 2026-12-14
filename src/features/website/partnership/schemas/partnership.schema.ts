import { z } from "zod";

export const partnershipSchema = z.object({
  fullName: z.string().trim().min(1, "الاسم الكامل مطلوب"),

  identityNumber: z.string().trim().min(1, "رقم الهوية مطلوب"),

  phone: z.string().trim().min(1, "رقم الجوال مطلوب"),

  companyName: z.string().trim().min(1, "اسم الشركة مطلوب"),

  commercialRegisterNumber: z
    .string()
    .trim()
    .min(1, "رقم السجل التجاري مطلوب"),

  email: z
    .string()
    .trim()
    .min(1, "البريد الإلكتروني مطلوب")
    .email("البريد الإلكتروني غير صحيح"),

  taxNumber: z.string().trim().min(1, "الرقم الضريبي مطلوب"),

  falLicenseNumber: z
    .string()
    .trim()
    .min(1, "رقم رخصة فال مطلوب"),

//   commercialRegisterFile: z
//     .file("صورة السجل التجاري مطلوبة"),

//   taxCertificateFile: z
//     .file("الشهادة الضريبية مطلوبة"),

//   companyLogo: z.file("شعار الشركة مطلوب"),
});