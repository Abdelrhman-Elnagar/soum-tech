"use client";

import { useEffect, useState } from "react";

import { getRemainingSeconds } from "../utils/auction-clock";

/**
 * Seconds left until `endDate`, ticking every second.
 * null = not measured yet (server render / first paint) or `endDate` is null.
 */
export function useRemainingSeconds(endDate: string | null) {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    if (!endDate) return;

    const update = () => setSeconds(getRemainingSeconds(endDate));

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, [endDate]);

  return endDate ? seconds : null;
}
