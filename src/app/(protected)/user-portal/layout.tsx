
import { DashboardLayout } from "@/features/protected/dashboard/shared/components/dashboard-layout";

import type { ReactNode } from "react";

export default function UserPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DashboardLayout
      sidebarType="user"
      title="لوحة المستخدم"
    >
      {children}
    </DashboardLayout>
  );
}
