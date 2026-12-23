import {
  AuctionDetailsPage,
  type AuctionDetailsParams,
  type AuctionDetailsSearchParams,
} from "@/features/website/auction-details/components/auction-details-page";

export default function Page(props: {
  params: AuctionDetailsParams;
  searchParams: AuctionDetailsSearchParams;
}) {
  return <AuctionDetailsPage {...props} />;
}