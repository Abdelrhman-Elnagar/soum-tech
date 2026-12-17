
import type { ReactNode } from "react";

import { DashboardShell } from "./dashboard-shell";

import type { DashboardUserSummary } from "../types/user-summary.types";

type DashboardLayoutProps = {
  children: ReactNode;
  sidebarType: "user" | "admin";
  title: string;
  userSummary?: DashboardUserSummary;
};

export function DashboardLayout({
  children,
  sidebarType,
  title,
  userSummary,
}: DashboardLayoutProps) {
  return (
    <DashboardShell
      sidebarType={sidebarType}
      title={title}
      userSummary={userSummary}
    >
      {children}
    </DashboardShell>
  );
}
