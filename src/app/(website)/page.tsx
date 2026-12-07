import { HomePage } from "@/features/website/home/components/home-page";
import type { HomeSearchParams } from "@/features/website/home/components/home-auctions";

type HomeProps = {
  searchParams: HomeSearchParams;
};

export default function Home({ searchParams }: HomeProps) {
  return <HomePage searchParams={searchParams} />;
}