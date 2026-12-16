"use client";

import { ExportButtons } from "@/features/protected/dashboard/shared/components/export-buttons";

import { exportBids } from "../services/bids-admin.service";

type BidsToolbarProps = {
  total: number;
};

export function BidsToolbar({ total }: BidsToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-6 py-5">
      <h2 className="text-lg font-bold text-[#101D3A]">
        اخر السومات{" "}
        <span className="text-[#E5482D]">({total.toLocaleString("en-US")})</span>
      </h2>

      <ExportButtons onExport={(format) => exportBids(format)} />
    </div>
  );
}