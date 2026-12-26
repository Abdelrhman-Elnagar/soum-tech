import type { StaticImageData } from "next/image";

export type Company = {
  id: string;
  name: string;
  email: string;
  phone: string;
  /** السجل التجاري */
  registrationNumber: string;
  /** رقم المعلن، not every company has one */
  advertiserNumber?: string;
  logo: StaticImageData | string;
};

export type CompanyFormValues = {
  name: string;
  phone: string;
  email: string;
  registrationNumber: string;
  logo: File | null;
};

export type MemberRole = "manager" | "delegate";

export type CompanyMember = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: MemberRole;
};

export type MemberFormValues = Omit<CompanyMember, "id">;

export type CompanyProperty = {
  id: string;
  number: string;
  name: string;
  assetsCount: number;
  startDate: string;
  endDate: string;
};
