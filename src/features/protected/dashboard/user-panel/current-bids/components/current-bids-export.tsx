"use client";

import { ExportButtons } from "@/features/protected/dashboard/shared/components/export-buttons";

import { exportCurrentBids } from "../services/current-bids.service";

export function CurrentBidsExport() {
  return <ExportButtons onExport={(format) => exportCurrentBids(format)} />;
}
