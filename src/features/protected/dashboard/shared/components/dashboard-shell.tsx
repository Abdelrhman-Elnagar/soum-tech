"use client";

import { Suspense, useState } from "react";
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  DashboardSidebar,
  type SidebarItem,
} from "./dashboard-sidebar";

import { DashboardHeader } from "./dashboard-header";
import { userSidebarItems } from "../config/user-sidebar";
import { adminSidebarItems } from "../config/admin-sidebar";

import type { ReactNode } from "react";
import type { DashboardUserSummary } from "../types/user-summary.types";

type DashboardShellProps = {
  children: ReactNode;
  sidebarType: "user" | "admin";
  title: string;
  userSummary?: DashboardUserSummary;
};

export function DashboardShell({
  children,
  sidebarType,
  title,
  userSummary,
}: DashboardShellProps) {
  // Mobile: sidebar slides in over the page. Desktop: sidebar collapses away.
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

  const sidebarItems: SidebarItem[] =
    sidebarType === "user" ? userSidebarItems : adminSidebarItems;

  const toggleSidebar = () => {
    // 1024px = Tailwind's `lg` breakpoint
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setIsDesktopCollapsed((prev) => !prev);
    } else {
      setIsMobileOpen((prev) => !prev);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-brand-navy p-3 lg:p-4">
      {isMobileOpen && (
        <button
          type="button"
          aria-label="إغلاق القائمة"
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <div
        id="dashboard-sidebar"
        className={cn(
          "fixed inset-y-0 right-0 z-50 transition-[transform,width,margin,visibility] duration-300",
          "lg:static lg:h-full lg:translate-x-0 lg:overflow-hidden",
          // mobile
          isMobileOpen ? "translate-x-0" : "max-lg:invisible translate-x-full",
          // desktop
          isDesktopCollapsed ? "lg:invisible lg:me-0 lg:w-0" : "lg:me-4 lg:w-64",
        )}
      >
        {/* usePathname() inside needs a Suspense boundary on dynamic routes */}
        <Suspense fallback={<div className="h-full w-64" />}>
          <DashboardSidebar
            items={sidebarItems}
            onNavigate={() => setIsMobileOpen(false)}
            // TODO: hook up logout (see core/auth/auth-client.ts)
          />
        </Suspense>
      </div>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-3xl bg-white">
        <div className="flex shrink-0 items-center gap-3 px-6 pt-6 lg:px-8">
          <button
            type="button"
            aria-label="تبديل القائمة الجانبية"
            aria-controls="dashboard-sidebar"
            onClick={toggleSidebar}
            className="mb-4 rounded-lg p-2 text-brand-orange transition-colors hover:bg-gray-100"
          >
            <Menu size={24} />
          </button>

          <div className="min-w-0 flex-1">
            <Suspense fallback={<div className="h-16" />}>
              <DashboardHeader title={title} user={userSummary} />
            </Suspense>
          </div>
        </div>

        <main className="mt-4 flex-1 overflow-y-auto bg-[#F7F8FA] p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}