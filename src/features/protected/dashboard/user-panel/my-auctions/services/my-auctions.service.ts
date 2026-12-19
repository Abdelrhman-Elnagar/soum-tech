import { auctionNameOptionsMock, myAuctionsMock, myPropertyFormMock } from "../data/my-auctions.mock";

import type { ExportFormat } from "../../../../../features/protected/dashboard/shared/types/export.typesed/dashboard/shared/types/export.types";
import type { PaginatedResult } from "../../../../../features/protected/dashboard/shared/types/pagination.typesashboard/shared/types/pagination.types";
import type {
  MyAuction,
  MyAuctionsTab,
  MyPropertyFormMode,
  MyPropertyFormValues,
} from "../types/my-auctions.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 10;

type MutationResponse = { success: boolean };

/* ---------- Reads ---------- */

export async function getMyAuctions({
  tab,
  page,
}: {
  tab: MyAuctionsTab;
  page: number;
}): Promise<PaginatedResult<MyAuction>> {
  const all = myAuctionsMock[tab];
  const pageCount = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: all.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: all.length,
  };
}

/** The tab badges / titles need both totals even though only one tab is open. */
export async function getMyAuctionsCounts(): Promise<Record<MyAuctionsTab, number>> {
  return { mine: myAuctionsMock.mine.length, companies: myAuctionsMock.companies.length };
}

export async function getAuctionNameOptions(): Promise<string[]> {
  return auctionNameOptionsMock;
}

/** null = the auction does not exist (the route renders 404). */
export async function getMyPropertyFormValues(id: string): Promise<MyPropertyFormValues | null> {
  const exists = [...myAuctionsMock.mine, ...myAuctionsMock.companies].some((a) => a.id === id);
  return exists ? myPropertyFormMock() : null;
}

/* ---------- Mutations ---------- */

export async function saveMyProperty(input: {
  mode: MyPropertyFormMode;
  /** the auction chosen in the modal (add) */
  auctionName?: string;
  followsInfath?: boolean;
  /** the auction being edited (edit) */
  auctionId?: string;
  values: MyPropertyFormValues;
}): Promise<MutationResponse> {
  // TODO: send as multipart/form-data to the real endpoint
  console.log("Save my property:", input);
  return { success: true };
}

/** إضافة عقارات متعددة: one Excel sheet with many properties. */
export async function importMyProperties(input: {
  auctionName: string;
  followsInfath: boolean;
  file: File;
}): Promise<MutationResponse> {
  console.log("Import properties:", { ...input, file: input.file.name });
  return { success: true };
}

export async function acceptAuctionResult(id: string): Promise<MutationResponse> {
  console.log("Accept auction result:", { id });
  return { success: true };
}

export async function rejectAuctionResult(id: string): Promise<MutationResponse> {
  console.log("Reject auction result:", { id });
  return { success: true };
}

/** إعادة طرح المزاد المرفوض */
export async function reAuction(id: string): Promise<MutationResponse> {
  console.log("Re-auction:", { id });
  return { success: true };
}

/** توثيق العقار (بانتظار التوثيق -> بانتظار الموافقة) */
export async function documentAuction(id: string): Promise<MutationResponse> {
  console.log("Document auction:", { id });
  return { success: true };
}

export async function exportMyAuctions(tab: MyAuctionsTab, format: ExportFormat) {
  console.log("Export my auctions:", { tab, format });
}
