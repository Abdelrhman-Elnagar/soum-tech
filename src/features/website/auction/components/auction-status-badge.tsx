
import type { AuctionStatus } from "../types/auction.types";

type AuctionStatusBadgeProps = {
  status: AuctionStatus;
};

const statusConfig = {
  upcoming: {
    label: "قريبًا",
    className: "bg-blue-50 text-blue-700",
  },
  ongoing: {
    label: "جاري الآن",
    className: "bg-green-50 text-green-700",
  },
  ended: {
    label: "منتهي",
    className: "bg-gray-100 text-gray-600",
  },
};

export function AuctionStatusBadge({
  status,
}: AuctionStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${config.className}`}
    >
      {config.label}
    </span>
  );
}