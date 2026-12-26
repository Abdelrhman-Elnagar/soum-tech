import type { RegisteredAuctionStatus } from "../types/registered-auctions.types";

export const REGISTERED_AUCTIONS_PATH = "/user-portal/registered-auctions";

export type RawSearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export function parseRegisteredAuctionsSearchParams(raw: RawSearchParams) {
  const value = first(raw.status);
  const status: RegisteredAuctionStatus =
    value === "upcoming" || value === "ended" ? value : "ongoing";
  const page = Number.parseInt(first(raw.page) ?? "1", 10);

  return { status, page: Number.isFinite(page) && page > 0 ? page : 1 };
}

export function buildRegisteredAuctionsHref({
  status = "ongoing",
  page = 1,
}: { status?: RegisteredAuctionStatus; page?: number } = {}) {
  const params = new URLSearchParams();
  if (status !== "ongoing") params.set("status", status);
  if (page > 1) params.set("page", String(page));

  const query = params.toString();
  return query ? `${REGISTERED_AUCTIONS_PATH}?${query}` : REGISTERED_AUCTIONS_PATH;
}
