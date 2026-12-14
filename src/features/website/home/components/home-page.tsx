
import { HomeHero } from "./home-hero";
import { HomePartnership } from "./home-partnership";
import { HomeAuctions, type HomeSearchParams } from "./home-auctions";

type HomePageProps = {
  searchParams: HomeSearchParams;
};

export function HomePage({ searchParams }: HomePageProps) {
  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
      <HomeHero />
      <HomePartnership />
      <HomeAuctions searchParams={searchParams} />
    </div>
  );
}
