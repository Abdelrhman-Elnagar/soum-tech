import { redirect } from "next/navigation";

import { MyPropertyWizard } from "@/features/protected/dashboard/user-panel/my-auctions/components/my-property-wizard";
import { emptyMyPropertyForm } from "@/features/protected/dashboard/user-panel/my-auctions/utils/my-auctions-form";
import {
  MY_AUCTIONS_PATH,
  type RawSearchParams,
} from "@/features/protected/dashboard/user-panel/my-auctions/utils/my-auctions-search-params";

/** اضافة عقار: opened by التالي in the إضافة مزاد modal. */
export default async function NewMyAuctionRoute({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const { auction, infath } = await searchParams;
  const auctionName = Array.isArray(auction) ? auction[0] : auction;

  // opened directly, without choosing an auction in the modal first
  if (!auctionName) redirect(MY_AUCTIONS_PATH);

  return (
    <MyPropertyWizard
      mode="add"
      auctionName={auctionName}
      followsInfath={(Array.isArray(infath) ? infath[0] : infath) !== "0"}
      initialValues={emptyMyPropertyForm()}
      backHref={MY_AUCTIONS_PATH}
    />
  );
}
