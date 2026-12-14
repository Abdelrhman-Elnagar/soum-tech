
import { DashboardLayout } from "@/features/protected/dashboard/shared/components/dashboard-layout";

import type { ReactNode } from "react";

export default function AdminPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DashboardLayout
      sidebarType="admin"
      title="لوحة الإدارة"
    >
      {children}
    </DashboardLayout>
  );
}
