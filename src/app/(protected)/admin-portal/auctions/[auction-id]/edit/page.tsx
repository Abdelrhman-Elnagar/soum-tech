import { notFound } from "next/navigation";

import { PropertyWizard } from "@/features/protected/dashboard/admin-panel/auctions/components/property-wizard/property-wizard";
import { getPropertyFormValues } from "@/features/protected/dashboard/admin-panel/auctions/services/auctions-admin.service";
import { AUCTIONS_BASE_PATH } from "@/features/protected/dashboard/admin-panel/auctions/utils/auctions-search-params";

type EditAuctionRouteProps = {
  params: Promise<{ "auction-id": string }>;
};

/** تعديل البيانات from the auctions list. */
export default async function EditAuctionRoute({
  params,
}: EditAuctionRouteProps) {
  const { "auction-id": auctionId } = await params;
  const values = await getPropertyFormValues(auctionId);

  if (!values) notFound();

  return (
    <PropertyWizard
      mode="edit-auction"
      auctionId={auctionId}
      initialValues={values}
      backHref={AUCTIONS_BASE_PATH}
    />
  );
}
