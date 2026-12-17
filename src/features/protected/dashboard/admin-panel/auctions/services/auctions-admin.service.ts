import { auctionsMock } from "../data/auctions.mock";
import { PROPERTIES_COUNT } from "../data/auction-details.mock";
import { propertyFormMock } from "../data/property-form.mock";

import type { ExportFormat } from "../../../shared/types/export.types";
import type { PaginatedResult } from "../../../shared/types/pagination.types";
import type { Auction, AuctionMapInput } from "../types/auction.types";
import type {
  PropertyFormMode,
  PropertyFormValues,
} from "../types/property-form.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 10;

type MutationResponse = { success: boolean };

/* ---------- Reads ---------- */

export async function getAuctions({
  page,
}: {
  page: number;
}): Promise<PaginatedResult<Auction>> {
  const pageCount = Math.max(1, Math.ceil(auctionsMock.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: auctionsMock.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: auctionsMock.length,
  };
}

export async function getAuctionById(id: string): Promise<Auction | null> {
  return auctionsMock.find((auction) => auction.id === id) ?? null;
}

/**
 * Starting values of the 3-step form. Without a propertyId it is the data of
 * the auction itself (تعديل البيانات from the list). Returns null when the
 * auction / property does not exist.
 */
export async function getPropertyFormValues(
  auctionId: string,
  propertyId?: string,
): Promise<PropertyFormValues | null> {
  if (!(await getAuctionById(auctionId))) return null;

  if (propertyId) {
    const index = Number.parseInt(propertyId, 10);
    if (!(index >= 1 && index <= PROPERTIES_COUNT)) return null;
  }

  return propertyFormMock();
}

/* ---------- Writes ---------- */

export async function savePropertyForm(input: {
  mode: PropertyFormMode;
  auctionId: string;
  propertyId?: string;
  values: PropertyFormValues;
}): Promise<MutationResponse> {
  // TODO: send as multipart/form-data to the real endpoint
  console.log("Save property form:", input);
  return { success: true };
}

export async function deleteAuction(id: string): Promise<MutationResponse> {
  console.log("Delete auction:", { id });
  return { success: true };
}

/** إعادة التأمين: return the deposit to the bidder. */
export async function reinsureAuction(id: string): Promise<MutationResponse> {
  console.log("Reinsure auction:", { id });
  return { success: true };
}

/** إلغاء متابعة انفاذ */
export async function cancelInfathFollow(id: string): Promise<MutationResponse> {
  console.log("Cancel Infath follow:", { id });
  return { success: true };
}

export async function updateAuctionMap(
  id: string,
  input: AuctionMapInput,
): Promise<MutationResponse> {
  // TODO: send as multipart/form-data to the real endpoint
  console.log("Update auction map:", { id, ...input });
  return { success: true };
}

/* ---------- Exports ---------- */

export async function exportAuctions(format: ExportFormat): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export auctions:", { format });
}

/** تقرير مخرجات المزاد */
export async function exportAuctionReport(auctionId: string): Promise<void> {
  console.log("Export auction report:", { auctionId });
}
