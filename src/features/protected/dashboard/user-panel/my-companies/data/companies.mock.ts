import cover from "@/assets/images/companies/company-1.png";

import type { Company, CompanyMember } from "../types/companies.types";

export const companiesMock: Company[] = Array.from({ length: 6 }, (_, index) => ({
  id: `company-${index + 1}`,
  name: "شركة الصفا والمروة",
  email: "omar27@gmail.com",
  phone: "966501234",
  registrationNumber: "4921041290",
  advertiserNumber: index % 2 === 0 ? "4921041290" : undefined,
  logo: cover,
}));

const memberNames = ["محمود عبدالرحمن عمر", "محمد خالد مصطفى", "يوسف ياسر علي"];

export const companyMembersMock: CompanyMember[] = Array.from({ length: 12 }, (_, index) => ({
  id: `member-${index + 1}`,
  name: memberNames[index % memberNames.length],
  email: "omar56@gmail.com",
  phone: "312-3423-321-12",
  role: index % 3 === 1 ? "manager" : "delegate",
}));
