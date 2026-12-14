
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import {
  DashboardSidebar,
  type SidebarItem,
} from "./dashboard-sidebar";

import { DashboardHeader } from "./dashboard-header";
import { userSidebarItems } from "../config/user-sidebar";
import { adminSidebarItems } from "../config/admin-sidebar";

import type { ReactNode } from "react";

type DashboardShellProps = {
  children: ReactNode;
  sidebarType: "user" | "admin";
  title: string;
};

export function DashboardShell({
  children,
  sidebarType,
  title,
}: DashboardShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const sidebarItems: SidebarItem[] =
    sidebarType === "user" ? userSidebarItems : adminSidebarItems;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="إغلاق القائمة"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <div
        className={`fixed inset-y-0 right-0 z-50 transition-transform duration-300 lg:static lg:translate-x-0 ${
          isSidebarOpen
            ? "translate-x-0"
            : "translate-x-full lg:translate-x-0"
        }`}
      >
        <DashboardSidebar
          items={sidebarItems}
          onNavigate={() => setIsSidebarOpen(false)}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-20 items-center gap-4 border-b bg-white px-4 lg:px-6">
          <button
            type="button"
            aria-label={isSidebarOpen ? "إغلاق القائمة" : "فتح القائمة"}
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className="min-w-0 flex-1">
            <DashboardHeader title={title} />
          </div>
        </div>

        <main className="flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
