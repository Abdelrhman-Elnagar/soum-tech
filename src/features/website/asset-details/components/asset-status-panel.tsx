"use client";

import { Fragment } from "react";

import { AuctionSchedule } from "@/features/website/auction/components/auction-schedule";
import type { AuctionStatus } from "@/features/website/auction/types/auction.types";

import { useRemainingSeconds } from "../hooks/use-remaining-seconds";
import {
  ENDING_SOON_SECONDS,
  URGENCY_STYLES,
  getUrgency,
  pad2,
  splitDuration,
} from "../utils/auction-clock";

type AssetStatusPanelProps = {
  status: AuctionStatus;
  startDate: string;
  endDate: string;
};

function EndedBlock() {
  return (
    <div className="flex h-20 items-center justify-center rounded-lg bg-[#E2531F] xl:h-[90px] text-lg font-semibold text-white xl:text-xl">
      مزاد منتهي
    </div>
  );
}

/** Plenty of time left: days / hours / minutes / seconds. */
function FullCountdown({ seconds }: { seconds: number }) {
  const { days, hours, minutes, seconds: secs } = splitDuration(seconds);
  const units = [
    { value: days, label: "يوم" },
    { value: hours, label: "ساعة" },
    { value: minutes, label: "دقيقة" },
    { value: secs, label: "ثانية" },
  ];

  return (
    <div
      dir="ltr"
      role="timer"
      aria-label={`الوقت المتبقي: ${days} يوم و${hours} ساعة و${minutes} دقيقة`}
      className="flex h-20 items-center justify-around rounded-lg border border-gray-200 px-2 sm:px-4 xl:h-[90px]"
    >
      {units.map((unit, index) => (
        <Fragment key={unit.label}>
          {index > 0 && (
            <span aria-hidden="true" className="pb-5 text-xl text-[#101D3A]">
              :
            </span>
          )}

          <div className="flex min-w-12 flex-col items-center xl:min-w-14">
            <span className="text-3xl font-bold tabular-nums leading-none text-[#101D3A] xl:text-4xl">
              {pad2(unit.value)}
            </span>
            <span className="mt-1.5 text-sm text-[#101D3A]">{unit.label}</span>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/** Last minutes: coloured banner with a shrinking progress line. */
function EndingSoonBanner({ seconds }: { seconds: number }) {
  const style = URGENCY_STYLES[getUrgency(seconds)];
  const { minutes, seconds: secs } = splitDuration(seconds);
  const progress = Math.min(100, (seconds / ENDING_SOON_SECONDS) * 100);

  return (
    <div
      role="timer"
      aria-label={`سوف ينتهي المزاد خلال ${minutes} دقيقة و${secs} ثانية`}
      className={`relative overflow-hidden rounded-lg ${style.bg} ${style.text}`}
    >
      {/* start-0 = right side in RTL, the line shrinks towards it */}
      <span
        aria-hidden="true"
        className={`absolute start-0 top-0 h-[3px] ${style.bar} transition-[width] duration-1000 ease-linear`}
        style={{ width: `${progress}%` }}
      />

      <div className="flex min-h-20 flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6 xl:min-h-[90px]">
        <p className="flex items-center gap-3 text-base font-semibold xl:text-lg">
          <span aria-hidden="true" className={`size-3.5 rounded-full ${style.dot}`} />
          سوف ينتهي المزاد خلال
        </p>

        <div className="flex items-center gap-4 xl:gap-6">
          <span aria-hidden="true" className="h-9 w-px bg-current opacity-40" />

          {/* minutes on the left, seconds on the right (as designed) */}
          <div dir="ltr" className="flex items-center gap-5">
            {[
              { value: minutes, label: "دقيقة" },
              { value: secs, label: "ثانية" },
            ].map((unit, index) => (
              <Fragment key={unit.label}>
                {index > 0 && <span aria-hidden="true" className="text-2xl">:</span>}

                <p dir="rtl" className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold tabular-nums xl:text-4xl">
                    {pad2(unit.value)}
                  </span>
                  <span className="text-base xl:text-lg">{unit.label}</span>
                </p>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AssetStatusPanel({ status, startDate, endDate }: AssetStatusPanelProps) {
  const seconds = useRemainingSeconds(status === "ongoing" ? endDate : null);

  if (status === "ended" || (status === "ongoing" && seconds === 0)) {
    return <EndedBlock />;
  }

  if (status === "upcoming") {
    // No design for this state: reuse the opening date/time box.
    return (
      <div className="rounded-lg bg-gray-50 p-3">
        <AuctionSchedule startDate={startDate} variant="joined" />
      </div>
    );
  }

  if (seconds === null) {
    return <div className="h-[90px] animate-pulse rounded-lg bg-gray-100" aria-hidden="true" />;
  }

  return seconds <= ENDING_SOON_SECONDS ? (
    <EndingSoonBanner seconds={seconds} />
  ) : (
    <FullCountdown seconds={seconds} />
  );
}
