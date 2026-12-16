import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import { getUsers } from "../services/users-admin.service";
import {
  buildUsersHref,
  parseUsersSearchParams,
  type RawSearchParams,
} from "../utils/users-search-params";

import { UsersManager } from "./users-manager";

type UsersPageProps = {
  searchParams: RawSearchParams;
};

export async function UsersPage({ searchParams }: UsersPageProps) {
  const query = parseUsersSearchParams(searchParams);
  const result = await getUsers(query);

  return (
    // key remounts the manager when the page or period changes, so the
    // selection and local edits reset with the new list
    <UsersManager
      key={`${result.page}-${query.filters.from}-${query.filters.to}`}
      users={result.items}
      total={result.total}
      filters={query.filters}
    >
      <DashboardPagination
        page={result.page}
        pageCount={result.pageCount}
        buildHref={(page) => buildUsersHref({ page, filters: query.filters })}
        className="border-t border-gray-200 px-6 py-4"
      />
    </UsersManager>
  );
}