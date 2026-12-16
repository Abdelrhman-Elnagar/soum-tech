"use client";

import { Plus } from "lucide-react";

import { ExportButtons } from "../../../../shared/components/export-buttons";

import type { ExportFormat } from "../../../../shared/types/export.types";

type LookupToolbarProps = {
  title: string;
  total: number;
  addLabel: string;
  onAdd: () => void;
  onExport: (format: ExportFormat) => void;
};

export function LookupToolbar({
  title,
  total,
  addLabel,
  onAdd,
  onExport,
}: LookupToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
      <h2 className="text-lg font-bold text-[#101D3A]">
        {title}{" "}
        <span className="text-[#E5482D]">({total.toLocaleString("en-US")})</span>
      </h2>

      {/* Add button first = right side in RTL, then XLS, then PDF (Figma order). */}
      <div className="flex items-center gap-5">
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex h-12 items-center gap-3 rounded-lg bg-[#EEA820] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          {addLabel}
          <Plus size={18} />
        </button>

        <ExportButtons onExport={onExport} />
      </div>
    </div>
  );
}
