import { Mail, Phone, UserRound } from "lucide-react";

import { cn } from "@/lib/utils";

import { FINANCIAL_DATA_BASE_PATH } from "../utils/financial-data-search-params";

import { PeriodField } from "./period-field";

import type { FinancialFilters as FinancialFiltersData } from "../types/financial-data.types";

type FinancialFiltersProps = {
  filters: FinancialFiltersData;
};

// First item sits on the right in RTL, same as the Figma.
const textFields = [
  { name: "name", placeholder: "الاسم", icon: UserRound },
  { name: "email", placeholder: "البريد الالكتروني", icon: Mail },
  { name: "phone", placeholder: "رقم الجوال", icon: Phone },
] as const;

/**
 * Plain GET form: submitting it puts the filters in the URL, so the server
 * component re-renders with the filtered list (and pagination keeps them).
 * The negative top margin makes the card overlap the banner above it.
 */
export function FinancialFilters({ filters }: FinancialFiltersProps) {
  return (
    <form
      key={JSON.stringify(filters)}
      method="get"
      action={FINANCIAL_DATA_BASE_PATH}
      role="search"
      className="relative z-10 mx-4 -mt-10 flex flex-wrap items-center gap-y-2 rounded-2xl bg-white p-3 shadow-[0_4px_20px_rgba(16,29,58,0.08)] ring-1 ring-gray-100 sm:mx-6"
    >
      {textFields.map(({ name, placeholder, icon: Icon }, index) => (
        <label
          key={name}
          className={cn(
            "flex min-h-12 min-w-44 flex-1 items-center gap-2 border-gray-200 px-4",
            index > 0 && "md:border-s",
          )}
        >
          <Icon size={20} className="shrink-0 text-[#EEA820]" />
          <input
            name={name}
            defaultValue={filters[name]}
            placeholder={placeholder}
            className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </label>
      ))}

      <PeriodField from={filters.from} to={filters.to} />

      <button
        type="submit"
        className="h-12 w-full rounded-lg bg-[#EEA820] px-8 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:w-auto sm:min-w-32"
      >
        بحث
      </button>
    </form>
  );
}