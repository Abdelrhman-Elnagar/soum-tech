
import { DashboardLayout } from "@/features/protected/dashboard/shared/components/dashboard-layout";

import { getDashboardUserSummary } from "@/features/protected/dashboard/shared/services/user-summary.service";

import type { ReactNode } from "react";

export default async function UserPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  const userSummary = await getDashboardUserSummary();

  return (
    <DashboardLayout
      sidebarType="user"
      title="لوحة المستخدم"
      userSummary={userSummary}
    >
      {children}
    </DashboardLayout>
  );
}
