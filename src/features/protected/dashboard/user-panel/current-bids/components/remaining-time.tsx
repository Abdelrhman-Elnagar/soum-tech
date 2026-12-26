"use client";

import { useEffect, useState } from "react";

const pad = (value: number) => String(value).padStart(2, "0");

/** DD:HH:MM:SS */
function format(milliseconds: number) {
  const total = Math.max(0, Math.floor(milliseconds / 1000));

  return [
    Math.floor(total / 86400),
    Math.floor(total / 3600) % 24,
    Math.floor(total / 60) % 60,
    total % 60,
  ]
    .map(pad)
    .join(":");
}

export function RemainingTime({ endDate }: { endDate: string }) {
  // null on the server, so the first client render matches it
  const [value, setValue] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setValue(format(new Date(endDate).getTime() - Date.now()));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [endDate]);

  return (
    <span dir="ltr" className="tabular-nums">
      {value ?? "--:--:--:--"}
    </span>
  );
}
