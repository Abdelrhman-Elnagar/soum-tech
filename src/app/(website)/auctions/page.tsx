import {
  AuctionsPage,
  type AuctionsSearchParams,
} from "@/features/website/auction/components/auctions-page";

type AuctionsProps = {
  searchParams: AuctionsSearchParams;
};

export default function Auctions({ searchParams }: AuctionsProps) {
  return <AuctionsPage searchParams={searchParams} />;
}