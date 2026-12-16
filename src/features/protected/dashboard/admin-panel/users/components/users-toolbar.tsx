"use client";

import { ExportButtons } from "@/features/protected/dashboard/shared/components/export-buttons";

// Same date-range popover as the financial data page.
import { PeriodField } from "../../financial-data/components/period-field";
import { exportUsers } from "../services/users-admin.service";
import { USERS_BASE_PATH } from "../utils/users-search-params";

import type { UsersFilters } from "../types/users.types";

type UsersToolbarProps = {
  total: number;
  filters: UsersFilters;
};

export function UsersToolbar({ total, filters }: UsersToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
      <h2 className="text-lg font-bold text-[#101D3A]">
        عدد المستخدمين{" "}
        <span className="text-[#E5482D]">({total.toLocaleString("en-US")})</span>
      </h2>

      {/* Plain GET form: the period goes in the URL, so pagination keeps it. */}
      <form
        key={`${filters.from}-${filters.to}`}
        method="get"
        action={USERS_BASE_PATH}
        role="search"
        className="flex min-w-72 items-center gap-2 rounded-lg border border-gray-200 pe-2"
      >
        <PeriodField from={filters.from} to={filters.to} />

        <button
          type="submit"
          className="h-9 shrink-0 rounded-md bg-[#EEA820] px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
        >
          تطبيق
        </button>
      </form>

      <ExportButtons onExport={(format) => exportUsers(format, filters)} />
    </div>
  );
}