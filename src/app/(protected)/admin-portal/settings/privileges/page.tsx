import { PrivilegesPage } from "@/features/protected/dashboard/admin-panel/privileges/components/privileges-page";

import type { RawSearchParams } from "@/features/protected/dashboard/admin-panel/privileges/utils/privileges-search-params";

type AdminPrivilegesRouteProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function AdminPrivilegesRoute({
  searchParams,
}: AdminPrivilegesRouteProps) {
  return <PrivilegesPage searchParams={await searchParams} />;
}
