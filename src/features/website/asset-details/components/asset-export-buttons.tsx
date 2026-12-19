"use client";

import type { AssetsExportFormat } from "@/features/website/auction-details/types/auction-asset.types";

import { exportAssetSection } from "../services/asset-details.service";
import type { AssetExportSection } from "../types/asset-details.types";

const buttonStyles: Record<AssetsExportFormat, { label: string; className: string }> = {
  xls: { label: "تصدير Excel", className: "bg-[#1D7A45]" },
  pdf: { label: "تصدير PDF", className: "bg-[#E8262B]" },
};

type AssetExportButtonsProps = {
  assetId: string;
  section: AssetExportSection;
  /** first = right side in RTL */
  formats: AssetsExportFormat[];
};

export function AssetExportButtons({
  assetId,
  section,
  formats,
}: AssetExportButtonsProps) {
  return (
    <div className="flex items-center gap-3">
      {formats.map((format) => (
        <button
          key={format}
          type="button"
          aria-label={buttonStyles[format].label}
          title={buttonStyles[format].label}
          onClick={() => exportAssetSection(assetId, section, format)}
          className={`flex h-10 w-8 items-center justify-center rounded text-[9px] font-bold uppercase text-white transition-opacity hover:opacity-85 ${buttonStyles[format].className}`}
        >
          {format}
        </button>
      ))}
    </div>
  );
}
