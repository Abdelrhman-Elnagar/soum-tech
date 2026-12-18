"use client";

import { Plus } from "lucide-react";

type JoinAuctionButtonProps = {
  assetId: string;
  assetName: string;
};

export function JoinAuctionButton({ assetId, assetName }: JoinAuctionButtonProps) {
  const handleClick = () => {
    // TODO: open the registration flow (login + entry deposit) once it is designed.
    console.log("Join auction:", { assetId });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`سجل في المزاد ${assetName}`}
      className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-md bg-[#101D3A] px-4 text-xs font-semibold text-white transition-opacity hover:opacity-90"
    >
      سجل في المزاد
      <Plus size={16} aria-hidden="true" />
    </button>
  );
}
