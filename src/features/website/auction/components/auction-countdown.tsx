"use client";

import { Fragment, useEffect, useState } from "react";

type AuctionCountdownProps = {
  endDate: string;
};

type TimeRemaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeRemaining(endDate: string): TimeRemaining {
  const difference = new Date(endDate).getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex min-w-8 flex-col items-center">
      <span className="text-sm font-bold tabular-nums text-[#101D3A]">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-[9px] text-gray-500">{label}</span>
    </div>
  );
}

export function AuctionCountdown({ endDate }: AuctionCountdownProps) {
  const [time, setTime] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    function updateCountdown() {
      setTime(getTimeRemaining(endDate));
    }

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [endDate]);

  if (!time) {
    return (
      <div
        className="h-[46px] animate-pulse rounded-lg bg-gray-100"
        aria-label="جاري تحميل الوقت المتبقي"
      />
    );
  }

  const units = [
    { value: time.days, label: "يوم" },
    { value: time.hours, label: "ساعة" },
    { value: time.minutes, label: "دقيقة" },
    { value: time.seconds, label: "ثانية" },
  ];

  return (
    <div
      dir="ltr"
      className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-2 py-1.5"
      aria-label={`الوقت المتبقي: ${time.days} يوم و${time.hours} ساعة و${time.minutes} دقيقة`}
    >
      {units.map((unit, index) => (
        <Fragment key={unit.label}>
          {index > 0 && (
            <span aria-hidden="true" className="pb-3 text-xs text-gray-400">
              :
            </span>
          )}
          <TimeUnit value={unit.value} label={unit.label} />
        </Fragment>
      ))}
    </div>
  );
}