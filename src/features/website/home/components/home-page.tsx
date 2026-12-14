import { HomeHero } from "./home-hero";
import { AuctionCompanies } from "@/features/website/partnership/components/partners-section";
import { HomeAuctions, type HomeSearchParams } from "./home-auctions";

type HomePageProps = {
  searchParams: HomeSearchParams;
};

export function HomePage({ searchParams }: HomePageProps) {
  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
      <HomeHero />
      <AuctionCompanies />
      <HomeAuctions searchParams={searchParams} />
    </div>
  );
}