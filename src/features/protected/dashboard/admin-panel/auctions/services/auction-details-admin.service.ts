import { auctionStatsMock, propertiesMock } from "../data/auction-details.mock";

import { getAuctionById } from "./auctions-admin.service";

import type { PaginatedResult } from "../../../shared/types/pagination.types";
import type {
  AuctionDetails,
  AuctionProperty,
} from "../types/auction-details.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 5;

type MutationResponse = { success: boolean };

/* ---------- Reads ---------- */

export async function getAuctionDetails(
  auctionId: string,
): Promise<AuctionDetails | null> {
  const auction = await getAuctionById(auctionId);
  if (!auction) return null;

  return {
    id: auction.id,
    title: `مزاد ${auction.name}`,
    companyName: `شركة ${auction.name}`,
    followsInfath: auction.followsInfath,
    stats: auctionStatsMock,
  };
}

export async function getAuctionProperties({
  page,
}: {
  auctionId: string;
  page: number;
}): Promise<PaginatedResult<AuctionProperty>> {
  const pageCount = Math.max(1, Math.ceil(propertiesMock.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: propertiesMock.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: propertiesMock.length,
  };
}

/* ---------- Writes ---------- */

export async function updateAuctionName(
  auctionId: string,
  title: string,
): Promise<MutationResponse> {
  console.log("Update auction name:", { auctionId, title });
  return { success: true };
}

export async function deleteProperty(
  auctionId: string,
  propertyId: string,
): Promise<MutationResponse> {
  console.log("Delete property:", { auctionId, propertyId });
  return { success: true };
}

/* ---------- Exports ---------- */

/** تصدير قائمة المسجلين */
export async function exportRegistrants(auctionId: string): Promise<void> {
  console.log("Export registrants:", { auctionId });
}
