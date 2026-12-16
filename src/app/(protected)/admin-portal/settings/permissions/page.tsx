import { PermissionsPage } from "@/features/protected/dashboard/admin-panel/permissions/components/permissions-page";

import type { RawSearchParams } from "@/features/protected/dashboard/admin-panel/permissions/utils/permissions-search-params";

type AdminPermissionsRouteProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function AdminPermissionsRoute({
  searchParams,
}: AdminPermissionsRouteProps) {
  return <PermissionsPage searchParams={await searchParams} />;
}
