import type { MyAuctionsTab } from "../types/my-auctions.types";

export const MY_AUCTIONS_PATH = "/user-portal/my-auctions";

export type RawSearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export function parseMyAuctionsSearchParams(raw: RawSearchParams) {
  const page = Number.parseInt(first(raw.page) ?? "1", 10);

  return {
    tab: (first(raw.tab) === "companies" ? "companies" : "mine") as MyAuctionsTab,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export function buildMyAuctionsHref({
  tab = "mine",
  page = 1,
}: { tab?: MyAuctionsTab; page?: number } = {}) {
  const params = new URLSearchParams();
  if (tab !== "mine") params.set("tab", tab);
  if (page > 1) params.set("page", String(page));

  const query = params.toString();
  return query ? `${MY_AUCTIONS_PATH}?${query}` : MY_AUCTIONS_PATH;
}

/** The 3-step form page. The modal's choices travel as query params. */
export function buildNewAuctionHref({
  auctionName,
  followsInfath,
}: {
  auctionName: string;
  followsInfath: boolean;
}) {
  const params = new URLSearchParams({
    auction: auctionName,
    infath: followsInfath ? "1" : "0",
  });

  return `${MY_AUCTIONS_PATH}/new?${params}`;
}

export const buildEditAuctionHref = (id: string) => `${MY_AUCTIONS_PATH}/${id}/edit`;
