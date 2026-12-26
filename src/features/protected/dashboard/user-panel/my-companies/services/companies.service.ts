import { myAuctionsMock } from "../../my-auctions/data/my-auctions.mock";
import { companiesMock, companyMembersMock } from "../data/companies.mock";

import type { ExportFormat } from "@/features/protected/dashboard/shared/types/export.types";
import type { PaginatedResult } from "@/features/protected/dashboard/shared/types/pagination.types";
import type {
  Company,
  CompanyFormValues,
  CompanyMember,
  CompanyProperty,
  MemberFormValues,
} from "../types/companies.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 5;

type MutationResponse = { success: boolean };

function paginate<T>(all: T[], page: number): PaginatedResult<T> {
  const pageCount = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: all.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: all.length,
  };
}

export async function getCompanies(): Promise<Company[]> {
  return companiesMock;
}

export async function getCompanyById(id: string): Promise<Company | null> {
  return companiesMock.find((company) => company.id === id) ?? null;
}

export async function getCompanyMembers(_companyId: string, page: number) {
  return paginate<CompanyMember>(companyMembersMock, page);
}

/** Same source as the "عقارات الشركات" tab in مزاداتي. */
export async function getCompanyProperties(_companyId: string, page: number) {
  const properties: CompanyProperty[] = myAuctionsMock.companies.map((auction) => ({
    id: auction.id,
    number: auction.number,
    name: auction.name,
    assetsCount: auction.assetsCount,
    startDate: "2026-11-15",
    endDate: "2027-04-27",
  }));

  return paginate(properties, page);
}

export async function saveCompany(input: {
  id?: string;
  values: CompanyFormValues;
}): Promise<MutationResponse> {
  console.log("Save company:", input);
  return { success: true };
}

export async function deleteCompany(id: string): Promise<MutationResponse> {
  console.log("Delete company:", { id });
  return { success: true };
}

export async function saveMember(input: {
  companyId: string;
  memberId?: string;
  values: MemberFormValues;
}): Promise<MutationResponse> {
  console.log("Save member:", input);
  return { success: true };
}

export async function deleteMember(companyId: string, memberId: string): Promise<MutationResponse> {
  console.log("Delete member:", { companyId, memberId });
  return { success: true };
}

export async function exportCompanyProperties(companyId: string, format: ExportFormat) {
  console.log("Export company properties:", { companyId, format });
}
