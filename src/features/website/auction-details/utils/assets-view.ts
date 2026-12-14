import type { AssetsView } from "../types/auction-asset.types";

export const ASSETS_PAGE_SIZE: Record<AssetsView, number> = {
  list: 20,
  cards: 12,
};

export function parseAssetsView(value?: string | string[]): AssetsView {
  const view = Array.isArray(value) ? value[0] : value;

  return view === "cards" ? "cards" : "list";
}
