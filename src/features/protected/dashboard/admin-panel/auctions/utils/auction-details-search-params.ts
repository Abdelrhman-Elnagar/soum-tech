import { AUCTIONS_BASE_PATH } from "./auctions-search-params";

export { parseAuctionsSearchParams as parseAuctionDetailsSearchParams } from "./auctions-search-params";

export function buildAuctionDetailsHref(auctionId: string, page = 1) {
  const base = `${AUCTIONS_BASE_PATH}/${auctionId}`;
  return page > 1 ? `${base}?page=${page}` : base;
}
