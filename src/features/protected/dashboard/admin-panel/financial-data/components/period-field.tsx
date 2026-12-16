"use client";

import { useCallback, useRef, useState } from "react";
import { CalendarDays } from "lucide-react";

import { AnchoredPopover } from "@/features/protected/dashboard/shared/components/anchored-popover";
import { cn } from "@/lib/utils";

type PeriodFieldProps = {
  from: string;
  to: string;
};

/**
 * "الفترة الزمنية" filter. The two dates live in hidden inputs inside the
 * form (the popover itself is rendered in a portal, outside the <form>).
 */
export function PeriodField({ from: initialFrom, to: initialTo }: PeriodFieldProps) {
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  const hasValue = Boolean(from || to);
  const label = hasValue ? `${from || "…"} → ${to || "…"}` : "الفترة الزمنية";

  return (
    <>
      <input type="hidden" name="from" value={from} />
      <input type="hidden" name="to" value={to} />

      <button
        ref={anchorRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-12 min-w-44 flex-1 items-center gap-2 border-gray-200 px-4 text-start md:border-s"
      >
        <CalendarDays size={20} className="shrink-0 text-[#EEA820]" />
        <span
          dir="ltr"
          className={cn(
            "truncate text-sm",
            hasValue ? "text-[#101D3A]" : "text-gray-400",
          )}
        >
          {label}
        </span>
      </button>

      <AnchoredPopover
        anchorRef={anchorRef}
        open={open}
        onClose={close}
        align="right"
        label="الفترة الزمنية"
        className="w-72 p-4"
      >
        <div className="space-y-3">
          <label className="block text-xs text-gray-600">
            من تاريخ
            <input
              type="date"
              value={from}
              max={to || undefined}
              onChange={(event) => setFrom(event.target.value)}
              className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-[#EEA820]"
            />
          </label>

          <label className="block text-xs text-gray-600">
            إلى تاريخ
            <input
              type="date"
              value={to}
              min={from || undefined}
              onChange={(event) => setTo(event.target.value)}
              className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-[#EEA820]"
            />
          </label>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => {
                setFrom("");
                setTo("");
              }}
              className="text-xs text-gray-500 hover:underline"
            >
              مسح
            </button>

            <button
              type="button"
              onClick={close}
              className="h-9 rounded-lg bg-[#EEA820] px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              تم
            </button>
          </div>
        </div>
      </AnchoredPopover>
    </>
  );
}