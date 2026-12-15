import { notFound } from "next/navigation";

import { PartnershipRequestDetailsView } from "@/features/protected/dashboard/admin-panel/companies/components/partnership-requests/partnership-request-details";
import { getPartnershipRequestById } from "@/features/protected/dashboard/admin-panel/companies/services/partnership-admin.service";

type PartnershipRequestRouteProps = {
  params: Promise<{ "request-id": string }>;
};

export default async function PartnershipRequestRoute({
  params,
}: PartnershipRequestRouteProps) {
  const { "request-id": requestId } = await params;
  const request = await getPartnershipRequestById(requestId);

  if (!request) notFound();

  return <PartnershipRequestDetailsView request={request} />;
}