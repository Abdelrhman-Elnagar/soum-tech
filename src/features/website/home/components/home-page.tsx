
import { HomeHero } from "./home-hero";
import { AuctionCompanies } from "./auction-companies";
import { HomeAuctions } from "./home-auctions";

export function HomePage() {
  return (
    // <div className="overflow-hidden rounded-t-[28px] bg-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <HomeHero />
        <AuctionCompanies />
        <HomeAuctions />
      </div>
    // </div>
  );
}
