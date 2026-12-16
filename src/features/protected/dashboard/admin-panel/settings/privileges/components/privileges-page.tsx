import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import { getAllPermissions } from "../../permissions/services/permissions-admin.service";
import { getPrivileges } from "../services/privileges-admin.service";
import {
  buildPrivilegesHref,
  parsePrivilegesSearchParams,
  type RawSearchParams,
} from "../utils/privileges-search-params";

import { PrivilegesManager } from "./privileges-manager";

type PrivilegesPageProps = {
  searchParams: RawSearchParams;
};

export async function PrivilegesPage({ searchParams }: PrivilegesPageProps) {
  const { page } = parsePrivilegesSearchParams(searchParams);

  const [result, permissions] = await Promise.all([
    getPrivileges({ page }),
    getAllPermissions(),
  ]);

  return (
    // key remounts the manager on page change so its local state resets
    <PrivilegesManager
      key={result.page}
      privileges={result.items}
      permissions={permissions}
      total={result.total}
    >
      <DashboardPagination
        page={result.page}
        pageCount={result.pageCount}
        buildHref={buildPrivilegesHref}
        className="border-t border-gray-200 px-6 py-4"
      />
    </PrivilegesManager>
  );
}
