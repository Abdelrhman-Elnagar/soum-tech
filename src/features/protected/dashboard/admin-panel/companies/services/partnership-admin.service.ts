import {
  companiesMock,
  partnershipRequestsMock,
  supervisorsMock,
} from "../data/partnership.mock";

import type {
  CompaniesFilters,
  Company,
  PaginatedResult,
} from "../types/company.types";
import type {
  PartnershipRequest,
  PartnershipRequestDetails,
  Supervisor,
} from "../types/partnership-request.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 9;

function paginate<T>(items: T[], page: number): PaginatedResult<T> {
  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: items.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: items.length,
  };
}

/* ---------- Reads ---------- */

export async function getCompaniesTabCounts() {
  return {
    companies: companiesMock.length,
    requests: partnershipRequestsMock.length,
  };
}

export async function getCompanies({
  page,
  filters,
}: {
  page: number;
  filters: CompaniesFilters;
}): Promise<PaginatedResult<Company>> {
  const matches = (value: string, term: string) =>
    !term || value.toLowerCase().includes(term.toLowerCase());

  const filtered = companiesMock.filter(
    (company) =>
      matches(company.name, filters.name) &&
      matches(company.phone, filters.phone) &&
      matches(company.email, filters.email) &&
      matches(company.commercialRegisterNumber, filters.commercialRegister),
  );

  return paginate(filtered, page);
}

export async function getPartnershipRequests({
  page,
}: {
  page: number;
}): Promise<PaginatedResult<PartnershipRequest>> {
  // The list only needs the row fields, not the full details.
  const rows: PartnershipRequest[] = partnershipRequestsMock.map(
    ({
      id,
      companyName,
      senderName,
      supervisorId,
      submittedAt,
      status,
      registeredInSoumtech,
    }) => ({
      id,
      companyName,
      senderName,
      supervisorId,
      submittedAt,
      status,
      registeredInSoumtech,
    }),
  );

  return paginate(rows, page);
}

export async function getPartnershipRequestById(
  id: string,
): Promise<PartnershipRequestDetails | null> {
  return partnershipRequestsMock.find((request) => request.id === id) ?? null;
}

export async function getSupervisors(): Promise<Supervisor[]> {
  return supervisorsMock;
}

/* ---------- Writes ---------- */

type MutationResponse = { success: boolean };

export async function updatePartnershipRequestStatus(
  id: string,
  status: "accepted" | "rejected",
): Promise<MutationResponse> {
  console.log("Update partnership request status:", { id, status });
  return { success: true };
}

export async function assignRequestSupervisor(
  id: string,
  supervisorId: string,
): Promise<MutationResponse> {
  console.log("Assign supervisor:", { id, supervisorId });
  return { success: true };
}