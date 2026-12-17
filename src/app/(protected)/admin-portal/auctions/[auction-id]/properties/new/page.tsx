import { notFound } from "next/navigation";

import { PropertyWizard } from "@/features/protected/dashboard/admin-panel/auctions/components/property-wizard/property-wizard";
import { getAuctionById } from "@/features/protected/dashboard/admin-panel/auctions/services/auctions-admin.service";
import { emptyPropertyForm } from "@/features/protected/dashboard/admin-panel/auctions/utils/property-form";

type NewPropertyRouteProps = {
  params: Promise<{ "auction-id": string }>;
};

/** اضافة عقار inside an auction. */
export default async function NewPropertyRoute({
  params,
}: NewPropertyRouteProps) {
  const { "auction-id": auctionId } = await params;

  if (!(await getAuctionById(auctionId))) notFound();

  return (
    <PropertyWizard
      mode="add-property"
      auctionId={auctionId}
      initialValues={emptyPropertyForm()}
      backHref={`/admin-portal/auctions/${auctionId}`}
    />
  );
}
