import { formatMoney, formatPlain } from "../utils/asset-details-format";

import type { PriceBreakdownItem } from "../types/asset-details.types";

type AssetPriceSummaryProps = {
  currentPrice: number;
  breakdown: PriceBreakdownItem[];
};

export function AssetPriceSummary({ currentPrice, breakdown }: AssetPriceSummaryProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-6 border-t border-gray-200 py-5">
      <div>
        <p className="text-lg font-bold text-[#101D3A] xl:text-xl">سعر السوم الحالي</p>
        <p className="mt-3 text-xl font-bold tabular-nums text-[#EEA820] xl:text-2xl">
          {formatMoney(currentPrice)} ر.س
        </p>
      </div>

      <dl className="w-full max-w-80 space-y-2">
        {breakdown.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-4 text-sm">
            <dt className="text-gray-500">{item.label}</dt>
            <dd className="font-bold tabular-nums text-[#101D3A]">
              {formatPlain(item.amount)} ريال
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
