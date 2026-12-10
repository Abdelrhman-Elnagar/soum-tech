
"use client";

import { LayoutGrid, List } from "lucide-react";

import type { AssetViewMode } from "../types/asset.types";

type AssetsToolbarProps = {
  viewMode: AssetViewMode;
  onViewModeChange: (mode: AssetViewMode) => void;
};

export function AssetsToolbar({
  viewMode,
  onViewModeChange,
}: AssetsToolbarProps) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onViewModeChange("grid")}
          aria-label="عرض البطاقات"
          aria-pressed={viewMode === "grid"}
          className={`rounded-lg p-2 transition-colors ${
            viewMode === "grid"
              ? "bg-[#101D3A] text-white"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          <LayoutGrid size={20} />
        </button>

        <button
          type="button"
          onClick={() => onViewModeChange("list")}
          aria-label="عرض القائمة"
          aria-pressed={viewMode === "list"}
          className={`rounded-lg p-2 transition-colors ${
            viewMode === "list"
              ? "bg-[#101D3A] text-white"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          <List size={20} />
        </button>
      </div>

      <div className="flex items-center gap-2">
        {/* PDF and Excel export actions will be implemented later */}
      </div>
    </div>
  );
}
