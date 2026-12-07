type AuctionScheduleProps = {
  startDate: string;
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

function ScheduleBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5 rounded-lg border border-gray-200 px-2 py-1.5">
      <span className="text-[10px] text-gray-500">{label}</span>
      <span dir="ltr" className="text-xs font-bold text-[#101D3A]">
        {value}
      </span>
    </div>
  );
}

export function AuctionSchedule({ startDate }: AuctionScheduleProps) {
  const date = new Date(startDate);

  return (
    <div className="grid grid-cols-2 gap-2">
      <ScheduleBox
        label="تاريخ فتح المزاد"
        value={dateFormatter.format(date)}
      />
      <ScheduleBox
        label="وقت فتح المزاد"
        value={timeFormatter.format(date)}
      />
    </div>
  );
}