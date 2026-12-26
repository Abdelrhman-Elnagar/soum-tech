import { getAuctions } from "@/features/website/auction/services/auction.service";

import { auctionRegistrationsMock } from "../data/registered-auctions.mock";

import type { PaginatedResult } from "@/features/protected/dashboard/shared/types/pagination.types";
import type {
  RegisteredAuction,
  RegisteredAuctionStatus,
} from "../types/registered-auctions.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 6;

export async function getRegisteredAuctions({
  status,
  page,
}: {
  status: RegisteredAuctionStatus;
  page: number;
}): Promise<PaginatedResult<RegisteredAuction>> {
  const auctions = await getAuctions();
  const registrations = new Map(auctionRegistrationsMock.map((r) => [r.auctionId, r]));

  const all = auctions.flatMap((auction) => {
    const registration = registrations.get(auction.id);
    if (!registration || auction.status !== status) return [];
    return [{ ...auction, isHighestBidder: registration.isHighestBidder }];
  });
  const pageCount = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: all.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: all.length,
  };
}
