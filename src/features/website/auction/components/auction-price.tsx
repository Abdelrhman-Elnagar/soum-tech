type AuctionPriceProps = {
  price: number;
  pricePerMeter?: number;
};

const numberFormatter = new Intl.NumberFormat("en-US");

export function AuctionPrice({ price, pricePerMeter }: AuctionPriceProps) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-bold text-[#101D3A]">سعر السوم الحالي</p>

      <p className="mt-0.5 text-sm font-bold tabular-nums text-[#EEA820]">
        {numberFormatter.format(price)}{" "}
        <span className="text-[10px] font-medium text-gray-500">ر.س</span>
      </p>

      {pricePerMeter !== undefined && (
        <p className="text-[10px] text-gray-400">
          ({numberFormatter.format(pricePerMeter)} ر.س للمتر)
        </p>
      )}
    </div>
  );
}