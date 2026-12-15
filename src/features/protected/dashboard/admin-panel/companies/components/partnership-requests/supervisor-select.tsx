"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Check, ChevronDown, Search } from "lucide-react";

import { cn } from "@/lib/utils";

import { AnchoredPopover } from "./anchored-popover";

import type { Supervisor } from "../../types/partnership-request.types";

type SupervisorSelectProps = {
  supervisors: Supervisor[];
  value: string | null;
  onChange: (supervisorId: string) => void;
};

export function SupervisorSelect({
  supervisors,
  value,
  onChange,
}: SupervisorSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const anchorRef = useRef<HTMLButtonElement>(null);

  const selected = supervisors.find((supervisor) => supervisor.id === value);

  const filtered = useMemo(() => {
    const term = query.trim();
    return term
      ? supervisors.filter((supervisor) => supervisor.name.includes(term))
      : supervisors;
  }, [supervisors, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-10 w-36 items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm transition-colors hover:border-gray-300"
      >
        <span
          className={cn(
            "flex-1 truncate text-start",
            selected ? "text-[#101D3A]" : "text-gray-400",
          )}
        >
          {selected?.name ?? "اختر"}
        </span>
        <ChevronDown size={14} className="shrink-0 text-gray-400" />
      </button>

      <AnchoredPopover
        anchorRef={anchorRef}
        open={open}
        onClose={close}
        align="right"
        label="المشرف على الطلب"
        className="w-[310px] p-4"
      >
        <p className="border-b border-gray-200 pb-3 text-xs text-gray-600">
          المشرف على الطلب
        </p>

        <label className="mt-3 flex h-11 items-center gap-2 rounded-lg border border-gray-200 px-3 focus-within:border-[#EEA820]">
          <Search size={18} className="shrink-0 text-[#EEA820]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث عن شخص"
            className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-gray-400"
          />
        </label>

        <ul
          role="listbox"
          className="mt-3 max-h-56 space-y-1 overflow-y-auto"
        >
          {filtered.length === 0 && (
            <li className="py-4 text-center text-xs text-gray-400">
              لا توجد نتائج
            </li>
          )}

          {filtered.map((supervisor) => {
            const isSelected = supervisor.id === value;

            return (
              <li key={supervisor.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(supervisor.id);
                    close();
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-gray-50"
                >
                  <Image
                    src={supervisor.avatar}
                    alt=""
                    width={36}
                    height={36}
                    className="size-9 shrink-0 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium text-[#101D3A]">
                    {supervisor.name}
                  </span>
                  {isSelected && (
                    <Check size={18} className="ms-auto text-[#22A447]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </AnchoredPopover>
    </>
  );
}