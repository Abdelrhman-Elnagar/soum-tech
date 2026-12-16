import Image from "next/image";
import salaryPng from "@/assets/icons/dashboard-icons/salary.png";

import { cn } from "@/lib/utils";

import { formatMoney } from "../utils/financial-format";

import type { FinancialSummary as FinancialSummaryData } from "../types/financial-data.types";

type FinancialSummaryProps = {
  summary: FinancialSummaryData;
};

// First item sits on the right in RTL, same as the Figma.
const stats: Array<{ field: keyof FinancialSummaryData; label: string }> = [
  { field: "walletsTotal", label: "المبالغ في محافظ العملاء" },
  { field: "pendingInAuctionsTotal", label: "المبالغ المعلقة في المزادات" },
  { field: "unprocessedWithdrawalsTotal", label: "طلبات السحب الغير معالجة" },
];

/** Bottom padding is large on purpose: the filters card overlaps it. */
export function FinancialSummary({ summary }: FinancialSummaryProps) {
  return (
    <section
      aria-label="ملخص البيانات المالية"
      className="relative overflow-hidden rounded-2xl bg-[linear-gradient(to_left,#0B2A45,#1E5073)] px-6 pt-10 pb-20"
    >
      {/* <CircleDollarSign
        aria-hidden="true"
        size={150}
        strokeWidth={1.2}
        className="absolute -right-6 top-4 text-white/10"
      /> */}

      {/* <SalaryIcon
     aria-hidden="true"
     className="pointer-events-none absolute -right-6 top-4 h-[150px] w-[150px] text-white/10"
        /> */}

<Image
  src={salaryPng}
  alt=""
  aria-hidden="true"
  width={150}
  height={150}
  className="pointer-events-none absolute -right-4 top-4 h-[150px] w-auto"
/>

      <dl className="relative flex flex-wrap items-center gap-y-6">
        {stats.map(({ field, label }, index) => (
          <div
            key={field}
            className={cn(
              "min-w-48 flex-1 px-6 text-center",
              index > 0 && "border-s border-white/20",
            )}
          >
            <dt className="text-sm text-white/80">{label}</dt>

            <dd className="mt-3 flex items-baseline justify-center gap-2 text-white">
              <span dir="ltr" className="text-2xl font-bold">
                {formatMoney(summary[field])}
              </span>
              <span className="text-xl font-bold">ر.س</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}