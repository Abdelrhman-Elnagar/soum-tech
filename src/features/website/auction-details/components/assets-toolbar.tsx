"use client";

import Link from "next/link";
import { LayoutGrid, List } from "lucide-react";

import { exportAuctionAssets } from "../services/auction-details.service";

import type {
  AssetsExportFormat,
  AssetsView,
} from "../types/auction-asset.types";

type AssetsToolbarProps = {
  view: AssetsView;
  basePath: string;
  auctionId: string;
};

// القائمة first = right side in RTL, same as the Figma.
const viewOptions: Array<{
  value: AssetsView;
  label: string;
  Icon: typeof List;
}> = [
  { value: "list", label: "القائمة", Icon: List },
  { value: "cards", label: "البطاقات", Icon: LayoutGrid },
];

// XLS first = right side in RTL (PDF ends up on the far left).
const exportOptions: Array<{
  format: AssetsExportFormat;
  label: string;
  colorClass: string;
}> = [
  { format: "xls", label: "تصدير Excel", colorClass: "bg-[#1D7A45]" },
  { format: "pdf", label: "تصدير PDF", colorClass: "bg-[#E8262B]" },
];

export function AssetsToolbar({ view, basePath, auctionId }: AssetsToolbarProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <nav aria-label="طريقة عرض الأصول" className="flex items-center gap-3">
        {viewOptions.map(({ value, label, Icon }) => {
          const isActive = value === view;

          return (
            <Link
              key={value}
              href={`${basePath}?view=${value}`}
              scroll={false}
              aria-current={isActive ? "page" : undefined}
              className={`inline-flex h-12 items-center gap-2.5 rounded-lg px-5 text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-[#101D3A] text-white"
                  : "bg-[#F3F4F6] text-[#101D3A] hover:bg-gray-200"
              }`}
            >
              <Icon size={20} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-3">
        {exportOptions.map(({ format, label, colorClass }) => (
          <button
            key={format}
            type="button"
            aria-label={label}
            title={label}
            onClick={() => exportAuctionAssets(auctionId, format, view)}
            className={`flex h-[52px] w-10 items-center justify-center rounded-md text-[10px] font-bold uppercase text-white transition-opacity hover:opacity-85 ${colorClass}`}
          >
            {format}
          </button>
        ))}
      </div>
    </div>
  );
}
