import { formatPlain } from "../utils/asset-details-format";

type AssetStatsProps = {
  entryDeposit: number;
  bidStep: number;
  bidsCount: number;
};

export function AssetStats({ entryDeposit, bidStep, bidsCount }: AssetStatsProps) {
  const stats = [
    { label: "عربون الدخول", value: `${formatPlain(entryDeposit)} ر.س` },
    { label: "فرق السوم", value: `${formatPlain(bidStep)} ر.س` },
    { label: "عدد السومات", value: formatPlain(bidsCount) },
  ];

  return (
    <dl className="grid grid-cols-3 rounded-xl border border-gray-200 py-4">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`flex flex-col items-center gap-3 px-2 ${index > 0 ? "border-s border-gray-200" : ""}`}
        >
          <dt className="text-sm font-bold text-[#101D3A]">{stat.label}</dt>
          <dd className="text-xl font-bold tabular-nums text-[#101D3A] xl:text-2xl">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
