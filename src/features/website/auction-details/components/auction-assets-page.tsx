
import { getAuctionAssetsPage } from "../services/auction-assets.service";
import { AuctionSummary } from "./auction-summary";
import { AssetsContent } from "./assets-content";
import { AssetsPagination } from "./assets-pagination";

type AuctionAssetsPageProps = {
  auctionId: string;
  page: number;
};

export async function AuctionAssetsPage({
  auctionId,
  page,
}: AuctionAssetsPageProps) {
  const result = await getAuctionAssetsPage(auctionId, page);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <h1 className="mb-6 text-2xl font-bold text-[#101D3A]">
        المزادات
      </h1>

      <AuctionSummary
        title={`مزاد رقم ${auctionId}`}
        assetsCount={result.total}
      />

<AssetsContent
  assets={result.items}
  auctionId={auctionId}
/>

      <AssetsPagination
        auctionId={auctionId}
        currentPage={result.currentPage}
        totalPages={result.totalPages}
      />
    </section>
  );
}
