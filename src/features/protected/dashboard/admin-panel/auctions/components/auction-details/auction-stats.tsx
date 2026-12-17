import {
  BadgeDollarSign,
  Building2,
  Gavel,
  Trophy,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import type { AuctionStats as AuctionStatsData } from "../../types/auction-details.types";

type AuctionStatsProps = {
  stats: AuctionStatsData;
};

// First card sits on the right in RTL, same as the Figma.
const cards: Array<{
  field: keyof AuctionStatsData;
  label: string;
  icon: LucideIcon;
  accentClass: string;
  iconClass: string;
  isMoney?: boolean;
}> = [
  {
    field: "totalSales",
    label: "إجمالي قيمة المبيعات",
    icon: BadgeDollarSign,
    accentClass: "bg-[#E5482D]",
    iconClass: "text-[#E5482D]/15",
    isMoney: true,
  },
  {
    field: "bidders",
    label: "عدد المزايدين",
    icon: Gavel,
    accentClass: "bg-brand-navy",
    iconClass: "text-brand-navy/15",
  },
  {
    field: "openedAssets",
    label: "عدد العقارات التي تم فتح السوم عليها",
    icon: Building2,
    accentClass: "bg-[#EEA820]",
    iconClass: "text-[#EEA820]/20",
  },
  {
    field: "entryDepositCharges",
    label: "شحن المحفظة (شحن عربون الدخول)",
    icon: Users,
    accentClass: "bg-[#12B76A]",
    iconClass: "text-[#12B76A]/20",
  },
  {
    field: "registered",
    label: "المسجلين",
    icon: Trophy,
    accentClass: "bg-[#1F5BE0]",
    iconClass: "text-[#1F5BE0]/15",
  },
  {
    field: "walletCharges",
    label: "شحن المحفظة",
    icon: Wallet,
    accentClass: "bg-[#5B3FE0]",
    iconClass: "text-[#5B3FE0]/15",
  },
];

export function AuctionStats({ stats }: AuctionStatsProps) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map(({ field, label, icon: Icon, accentClass, iconClass, isMoney }) => (
        <div
          key={field}
          className="relative flex min-h-32 flex-col justify-between overflow-hidden rounded-xl bg-white p-5 shadow-sm"
        >
          <Icon
            aria-hidden="true"
            size={72}
            strokeWidth={1.5}
            className={`pointer-events-none absolute bottom-3 left-4 ${iconClass}`}
          />

          <div>
            <dt className="text-sm font-medium text-[#101D3A]">{label}</dt>
            <span className={`mt-2 block h-1 w-10 rounded-full ${accentClass}`} />
          </div>

          <dd className="relative mt-4 text-2xl font-bold text-[#101D3A]">
            {isMoney ? (
              <>
                <span dir="ltr">{stats[field].toLocaleString("en-US")}</span> ر.س
              </>
            ) : (
              stats[field].toLocaleString("en-US")
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
