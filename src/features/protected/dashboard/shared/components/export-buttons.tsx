"use client";

import { cn } from "@/lib/utils";

import type { ExportFormat } from "../types/export.types";

type ExportButtonsProps = {
  onExport: (format: ExportFormat) => void;
  /** "md" = toolbar buttons, "sm" = small icons inside table rows */
  size?: "md" | "sm";
  className?: string;
};

// XLS first = right side in RTL, same as the Figma.
const buttons: Array<{ format: ExportFormat; label: string; colorClass: string }> = [
  { format: "xls", label: "تصدير Excel", colorClass: "bg-[#1D7A45]" },
  { format: "pdf", label: "تصدير PDF", colorClass: "bg-[#E8262B]" },
];

const sizeClass = {
  md: "h-10 w-8 rounded-md text-[9px]",
  sm: "h-7 w-6 rounded text-[7px]",
} as const;

export function ExportButtons({
  onExport,
  size = "md",
  className,
}: ExportButtonsProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {buttons.map(({ format, label, colorClass }) => (
        <button
          key={format}
          type="button"
          aria-label={label}
          title={label}
          onClick={() => onExport(format)}
          className={cn(
            "flex items-center justify-center font-bold uppercase text-white transition-opacity hover:opacity-85",
            sizeClass[size],
            colorClass,
          )}
        >
          {format}
        </button>
      ))}
    </div>
  );
}