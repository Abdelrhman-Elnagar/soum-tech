import {
  AuctionDetailsPage,
  type AuctionDetailsParams,
  type AuctionDetailsSearchParams,
} from "@/features/website/auction-details/components/auction-details-page";

type AuctionAssetsRouteProps = {
  params: AuctionDetailsParams;
  searchParams: AuctionDetailsSearchParams;
};

export default function AuctionAssetsRoute({
  params,
  searchParams,
}: AuctionAssetsRouteProps) {
  return <AuctionDetailsPage params={params} searchParams={searchParams} />;
}
