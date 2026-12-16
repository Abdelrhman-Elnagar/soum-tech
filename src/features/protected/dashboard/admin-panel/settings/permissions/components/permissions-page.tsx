import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import { getPermissions } from "../services/permissions-admin.service";
import {
  buildPermissionsHref,
  parsePermissionsSearchParams,
  type RawSearchParams,
} from "../utils/permissions-search-params";

import { PermissionsManager } from "./permissions-manager";

type PermissionsPageProps = {
  searchParams: RawSearchParams;
};

export async function PermissionsPage({ searchParams }: PermissionsPageProps) {
  const { page } = parsePermissionsSearchParams(searchParams);
  const result = await getPermissions({ page });

  return (
    // key remounts the manager on page change so its local state resets
    <PermissionsManager
      key={result.page}
      permissions={result.items}
      total={result.total}
    >
      <DashboardPagination
        page={result.page}
        pageCount={result.pageCount}
        buildHref={buildPermissionsHref}
        className="border-t border-gray-200 px-6 py-4"
      />
    </PermissionsManager>
  );
}
