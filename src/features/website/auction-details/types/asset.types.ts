
import type { StaticImageData } from "next/image";

export type AssetViewMode = "grid" | "list";

export type Asset = {
  id: string;
  title: string;
  image: StaticImageData | string;
  location: string;
  area: number;
  marketPrice: number;
  startingPrice: number;
};
