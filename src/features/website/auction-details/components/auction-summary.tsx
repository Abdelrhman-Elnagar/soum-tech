
type AuctionSummaryProps = {
  title: string;
  assetsCount: number;
};

export function AuctionSummary({
  title,
  assetsCount,
}: AuctionSummaryProps) {
  return (
    <section className="mb-6 flex flex-col gap-4 rounded-xl bg-[#F3F4F6] px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-base font-bold text-[#101D3A]">
          {title}
        </h2>

        <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
          <span className="text-[#EEA820]">▣</span>
          عدد الأصول
          <span className="font-bold text-[#E2531F]">
            ({assetsCount})
          </span>
        </p>
      </div>

      <div className="flex items-center gap-4">
        {/* Auction organization logos will be added here */}
      </div>
    </section>
  );
}
