
import auctionImage from "@/assets/images/auctions/auction-1.png";

import type { Asset } from "../types/asset.types";

export const mockAssets: Asset[] = Array.from(
  { length: 12 },
  (_, index) => ({
    id: `asset-${String(index + 1).padStart(3, "0")}`,
    title: `قطعة أرض رقم ${index + 1}`,
    image: auctionImage,
    location: "الدمام - المملكة العربية السعودية",
    area: 325.22,
    marketPrice: 500_000_000,
    startingPrice: 400_000_000,
  }),
);
