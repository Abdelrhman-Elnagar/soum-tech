import { notFound } from "next/navigation";

import { MyPropertyWizard } from "@/features/protected/dashboard/user-panel/my-auctions/components/my-property-wizard";
import { getMyPropertyFormValues } from "@/features/protected/dashboard/user-panel/my-auctions/services/my-auctions.service";
import { MY_AUCTIONS_PATH } from "@/features/protected/dashboard/user-panel/my-auctions/utils/my-auctions-search-params";

/** The pencil icon in the my-auctions list. */
export default async function EditMyAuctionRoute({
  params,
}: {
  params: Promise<{ "auction-id": string }>;
}) {
  const { "auction-id": auctionId } = await params;
  const values = await getMyPropertyFormValues(auctionId);

  if (!values) notFound();

  return (
    <MyPropertyWizard
      mode="edit"
      auctionId={auctionId}
      initialValues={values}
      backHref={MY_AUCTIONS_PATH}
    />
  );
}
