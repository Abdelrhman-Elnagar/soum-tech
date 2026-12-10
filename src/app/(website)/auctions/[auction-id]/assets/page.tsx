
import { AuctionAssetsPage } from "@/features/website/auction-details/components/auction-assets-page";

type PageProps = {
  params: Promise<{
    "auction-id": string;
  }>;
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function Page({
  params,
  searchParams,
}: PageProps) {
  const [{ "auction-id": auctionId }, query] = await Promise.all([
    params,
    searchParams,
  ]);

  const parsedPage = Number(query.page ?? "1");
  const page =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  return <AuctionAssetsPage auctionId={auctionId} page={page} />;
}
