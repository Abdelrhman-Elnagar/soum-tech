import { UsersPage } from "@/features/protected/dashboard/admin-panel/users/components/users-page";

import type { RawSearchParams } from "@/features/protected/dashboard/admin-panel/users/utils/users-search-params";

type AdminUsersRouteProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function AdminUsersRoute({
  searchParams,
}: AdminUsersRouteProps) {
  return <UsersPage searchParams={await searchParams} />;
}