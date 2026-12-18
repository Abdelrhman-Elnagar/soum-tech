type AuctionScheduleProps = {
  startDate: string;
  /**
   * "split" (default) = two separate boxes, as on the auction cards.
   * "joined" = one box with a divider, as on the assets list/cards.
   */
  variant?: "split" | "joined";
};

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  timeZone: "Asia/Riyadh",
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Riyadh",
});

function ScheduleCell({ label, value }: { label: string; value: string }) {
  return (
    <>
      <span className="text-[10px] text-gray-500">{label}</span>
      <span dir="ltr" className="text-xs font-bold text-[#101D3A]">
        {value}
      </span>
    </>
  );
}

export function AuctionSchedule({
  startDate,
  variant = "split",
}: AuctionScheduleProps) {
  const date = new Date(startDate);
  const dateValue = dateFormatter.format(date);
  const timeValue = timeFormatter.format(date);

  if (variant === "joined") {
    return (
      <div className="grid grid-cols-2 rounded-lg border border-gray-200 py-1.5">
        <div className="flex flex-col items-center gap-0.5 px-2">
          <ScheduleCell label="تاريخ فتح المزاد" value={dateValue} />
        </div>

        <div className="flex flex-col items-center gap-0.5 border-s border-gray-200 px-2">
          <ScheduleCell label="وقت فتح المزاد" value={timeValue} />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="flex flex-col items-center gap-0.5 rounded-lg border border-gray-200 px-2 py-1.5">
        <ScheduleCell label="تاريخ فتح المزاد" value={dateValue} />
      </div>

      <div className="flex flex-col items-center gap-0.5 rounded-lg border border-gray-200 px-2 py-1.5">
        <ScheduleCell label="وقت فتح المزاد" value={timeValue} />
      </div>
    </div>
  );
}
