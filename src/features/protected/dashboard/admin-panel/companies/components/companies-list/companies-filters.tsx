import Link from "next/link";
import { Building2, Phone, Mail, ReceiptText } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  buildCompaniesHref,
  COMPANIES_BASE_PATH,
} from "../../utils/companies-search-params";

import type { CompaniesFilters } from "../../types/company.types";

type CompaniesFiltersProps = {
  filters: CompaniesFilters;
};

const fields = [
  { name: "name", key: "name", placeholder: "اسم الشركة", icon: Building2 },
  { name: "phone", key: "phone", placeholder: "رقم الجوال", icon: Phone },
  { name: "email", key: "email", placeholder: "البريد الالكتروني", icon: Mail },
  {
    name: "cr",
    key: "commercialRegister",
    placeholder: "السجل التجاري",
    icon: ReceiptText,
  },
] as const;

/**
 * Plain GET form: submitting it puts the filters in the URL, so the server
 * component re-renders with the filtered list (and pagination keeps them).
 */
export function CompaniesFilters({ filters }: CompaniesFiltersProps) {
  return (
    <form
      key={JSON.stringify(filters)}
      method="get"
      action={COMPANIES_BASE_PATH}
      className="flex flex-wrap items-center gap-y-3 border-b border-gray-200 px-6 py-4"
    >
      <input type="hidden" name="tab" value="companies" />

      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-y-3">
        {fields.map(({ name, key, placeholder, icon: Icon }, index) => (
          <label
            key={name}
            className={cn(
              "flex min-w-44 flex-1 items-center gap-2 px-4",
              index > 0 && "border-s border-gray-200",
            )}
          >
            <Icon size={20} className="shrink-0 text-[#EEA820]" />
            <input
              name={name}
              defaultValue={filters[key]}
              placeholder={placeholder}
              className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
          </label>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Link
          href={buildCompaniesHref({ tab: "companies" })}
          className="inline-flex h-10 items-center rounded-lg border border-[#EEA820] px-4 text-xs font-medium text-[#EEA820] transition-colors hover:bg-amber-50"
        >
          اعادة تعيين
        </Link>

        <button
          type="submit"
          className="h-10 min-w-20 rounded-lg bg-[#EEA820] px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
        >
          بحث
        </button>
      </div>
    </form>
  );
}