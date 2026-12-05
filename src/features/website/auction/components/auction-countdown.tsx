
"use client";

import { useEffect, useState } from "react";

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
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function TimeUnit({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-base font-bold tabular-nums text-[#101D3A]">
        {String(value).padStart(2, "0")}
      </span>

      <span className="text-[10px] text-gray-500">{label}</span>
    </div>
  );
}

export function AuctionCountdown({
  endDate,
}: AuctionCountdownProps) {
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
        className="h-12 animate-pulse rounded-lg bg-gray-100"
        aria-label="جاري تحميل الوقت المتبقي"
      />
    );
  }

  return (
    <div
      className="flex items-center justify-center gap-4"
      aria-label={`الوقت المتبقي: ${time.days} يوم و${time.hours} ساعة و${time.minutes} دقيقة`}
    >
      <TimeUnit value={time.days} label="يوم" />
      <TimeUnit value={time.hours} label="ساعة" />
      <TimeUnit value={time.minutes} label="دقيقة" />
      <TimeUnit value={time.seconds} label="ثانية" />
    </div>
  );
}
