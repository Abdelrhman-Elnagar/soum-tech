
"use client";

import { useState } from "react";

import type { Asset, AssetViewMode } from "../types/asset.types";
import { AssetsToolbar } from "./assets-toolbar";
import { AssetsGrid } from "./assets-grid";
import { AssetsTable } from "./assets-table";

type AssetsContentProps = {
  assets: Asset[];
  auctionId: string;
};

export function AssetsContent({
  assets,
  auctionId,
}: AssetsContentProps) {
  const [viewMode, setViewMode] = useState<AssetViewMode>("grid");

  return (
    <div>
      <AssetsToolbar
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {viewMode === "grid" ? (
        <AssetsGrid
          assets={assets}
          auctionId={auctionId}
        />
      ) : (
        <AssetsTable
          assets={assets}
          auctionId={auctionId}
        />
      )}
    </div>
  );
}
