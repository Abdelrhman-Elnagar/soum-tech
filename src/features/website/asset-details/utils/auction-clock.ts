/** From this point the page switches to the "ending soon" banner. */
export const ENDING_SOON_SECONDS = 180;

export function getRemainingSeconds(endDate: string, now = Date.now()) {
  return Math.max(0, Math.floor((new Date(endDate).getTime() - now) / 1000));
}

export function splitDuration(totalSeconds: number) {
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  };
}

export const pad2 = (value: number) => String(value).padStart(2, "0");

export type Urgency = "safe" | "caution" | "warning" | "critical";

// > 90s green, 61-90s amber, 31-60s orange, last 30s red (as in the Figma)
export function getUrgency(seconds: number): Urgency {
  if (seconds > 90) return "safe";
  if (seconds > 60) return "caution";
  if (seconds > 30) return "warning";
  return "critical";
}

// Full class names so Tailwind can see them.
export const URGENCY_STYLES: Record<
  Urgency,
  { text: string; bg: string; bar: string; dot: string }
> = {
  safe: {
    text: "text-[#34A853]",
    bg: "bg-[#EAF7EE]",
    bar: "bg-[#34A853]",
    dot: "bg-[#34A853]",
  },
  caution: {
    text: "text-[#F0A500]",
    bg: "bg-[#FFF6E0]",
    bar: "bg-[#F0A500]",
    dot: "bg-[#F0A500]",
  },
  warning: {
    text: "text-[#F26B1D]",
    bg: "bg-[#FFF0E6]",
    bar: "bg-[#F26B1D]",
    dot: "bg-[#F26B1D]",
  },
  critical: {
    text: "text-[#E02424]",
    bg: "bg-[#FDECEC]",
    bar: "bg-[#E02424]",
    dot: "bg-[#E02424]",
  },
};
