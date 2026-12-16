"use client";

import { ExportButtons } from "@/features/protected/dashboard/shared/components/export-buttons";

import { exportFinancialData } from "../services/financial-data-admin.service";

import type { FinancialFilters } from "../types/financial-data.types";

type UsersFinancialToolbarProps = {
  total: number;
  /** current filters, so the export matches what is on screen */
  filters: FinancialFilters;
};

export function UsersFinancialToolbar({
  total,
  filters,
}: UsersFinancialToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-6 py-5">
      <h2 className="text-lg font-bold text-[#101D3A]">
        المستخدمين{" "}
        <span className="text-[#E5482D]">({total.toLocaleString("en-US")})</span>
      </h2>

      <ExportButtons onExport={(format) => exportFinancialData(format, filters)} />
    </div>
  );
}