
import type { ReactNode } from "react";

import { DashboardShell } from "./dashboard-shell";

type DashboardLayoutProps = {
  children: ReactNode;
  sidebarType: "user" | "admin";
  title: string;
};

export function DashboardLayout({
  children,
  sidebarType,
  title,
}: DashboardLayoutProps) {
  return (
    <DashboardShell
      sidebarType={sidebarType}
      title={title}
    >
      {children}
    </DashboardShell>
  );
}
