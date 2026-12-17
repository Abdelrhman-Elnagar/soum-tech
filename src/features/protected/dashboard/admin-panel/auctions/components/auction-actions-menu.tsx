"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  EllipsisVertical,
  FileSpreadsheet,
  Map,
  Pencil,
  RefreshCw,
  Trash2,
} from "lucide-react";

import { AnchoredPopover } from "@/features/protected/dashboard/shared/components/anchored-popover";

import { getAuctionActions, type AuctionAction } from "../utils/auction-format";
import { AUCTIONS_BASE_PATH } from "../utils/auctions-search-params";

import type { Auction } from "../types/auction.types";

type AuctionActionsMenuProps = {
  auction: Auction;
  onAction: (action: Exclude<AuctionAction, "edit-data">) => void;
};

const actionConfig: Record<AuctionAction, { label: string; icon: ReactNode }> = {
  delete: { label: "حذف", icon: <Trash2 size={18} /> },
  reinsure: { label: "إعادة التأمين", icon: <RefreshCw size={18} /> },
  "export-report": {
    label: "تقرير مخرجات المزاد",
    icon: <FileSpreadsheet size={18} className="text-[#1D7A45]" />,
  },
  "edit-data": { label: "تعديل البيانات", icon: <Pencil size={18} /> },
  "edit-infath": { label: "تعديل انفاذ", icon: <Pencil size={18} /> },
  "edit-map": { label: "تعديل الخريطة", icon: <Map size={18} /> },
};

const itemClass =
  "flex h-10 w-full items-center gap-3 px-4 text-sm text-gray-600 transition-colors hover:bg-gray-50";

export function AuctionActionsMenu({
  auction,
  onAction,
}: AuctionActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        aria-label="العمليات"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-lg p-1.5 text-[#101D3A] transition-colors hover:bg-gray-100"
      >
        <EllipsisVertical size={20} />
      </button>

      <AnchoredPopover
        anchorRef={anchorRef}
        open={open}
        onClose={close}
        align="left"
        label="العمليات"
        className="w-52 overflow-hidden py-1"
      >
        <div role="menu">
          {getAuctionActions(auction).map((action) => {
            const { label, icon } = actionConfig[action];

            // تعديل البيانات opens the 3-step form page instead of a modal
            if (action === "edit-data") {
              return (
                <Link
                  key={action}
                  role="menuitem"
                  href={`${AUCTIONS_BASE_PATH}/${auction.id}/edit`}
                  onClick={close}
                  className={itemClass}
                >
                  {icon}
                  {label}
                </Link>
              );
            }

            return (
              <button
                key={action}
                type="button"
                role="menuitem"
                onClick={() => {
                  close();
                  onAction(action);
                }}
                className={itemClass}
              >
                {icon}
                {label}
              </button>
            );
          })}
        </div>
      </AnchoredPopover>
    </>
  );
}
