import Link from "next/link";
import {
  Check,
  Eye,
  Gavel,
  Pencil,
  ShieldCheck,
  X,
  type LucideIcon,
} from "lucide-react";

import { getMyAuctionActions } from "../utils/my-auctions-format";
import { buildEditAuctionHref } from "../utils/my-auctions-search-params";

import type { MyAuction, MyAuctionAction } from "../types/my-auctions.types";

const actionConfig: Record<MyAuctionAction, { label: string; icon: LucideIcon }> = {
  "accept-result": { label: "اعتماد نتيجة المزاد", icon: Check },
  "reject-result": { label: "رفض نتيجة المزاد", icon: X },
  "view-rejection": { label: "عرض سبب الرفض", icon: Eye },
  "re-auction": { label: "إعادة طرح المزاد", icon: Gavel },
  edit: { label: "تعديل البيانات", icon: Pencil },
  document: { label: "توثيق العقار", icon: ShieldCheck },
};

const iconClass =
  "flex size-9 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-[#101D3A]";

type AuctionRowActionsProps = {
  auction: MyAuction;
  onAction: (action: Exclude<MyAuctionAction, "edit">) => void;
};

/** The icon buttons of one row. "edit" is a link to the form page, the rest open a modal. */
export function AuctionRowActions({ auction, onAction }: AuctionRowActionsProps) {
  const actions = getMyAuctionActions(auction);

  if (actions.length === 0) return null;

  return (
    <div className="flex items-center gap-1">
      {actions.map((action) => {
        const { label, icon: Icon } = actionConfig[action];

        if (action === "edit") {
          return (
            <Link
              key={action}
              href={buildEditAuctionHref(auction.id)}
              aria-label={label}
              title={label}
              className={iconClass}
            >
              <Icon size={20} />
            </Link>
          );
        }

        return (
          <button
            key={action}
            type="button"
            aria-label={label}
            title={label}
            onClick={() => onAction(action)}
            className={iconClass}
          >
            <Icon size={20} />
          </button>
        );
      })}
    </div>
  );
}
