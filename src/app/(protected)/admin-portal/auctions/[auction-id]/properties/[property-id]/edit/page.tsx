import { notFound } from "next/navigation";

import { PropertyWizard } from "@/features/protected/dashboard/admin-panel/auctions/components/property-wizard/property-wizard";
import { getPropertyFormValues } from "@/features/protected/dashboard/admin-panel/auctions/services/auctions-admin.service";

type EditPropertyRouteProps = {
  params: Promise<{ "auction-id": string; "property-id": string }>;
};

/** Edit one property (the pencil in the auction's properties table). */
export default async function EditPropertyRoute({
  params,
}: EditPropertyRouteProps) {
  const { "auction-id": auctionId, "property-id": propertyId } = await params;
  const values = await getPropertyFormValues(auctionId, propertyId);

  if (!values) notFound();

  return (
    <PropertyWizard
      mode="edit-property"
      auctionId={auctionId}
      propertyId={propertyId}
      initialValues={values}
      backHref={`/admin-portal/auctions/${auctionId}`}
    />
  );
}
