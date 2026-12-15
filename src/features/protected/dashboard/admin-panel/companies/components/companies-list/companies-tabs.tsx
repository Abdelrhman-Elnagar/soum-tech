import Link from "next/link";

import { cn } from "@/lib/utils";

import {
  buildCompaniesHref,
  type CompaniesTab,
} from "../../utils/companies-search-params";

type CompaniesTabsProps = {
  activeTab: CompaniesTab;
  counts: Record<CompaniesTab, number>;
};

// First item sits on the right in RTL, same as the Figma.
const tabs: Array<{ key: CompaniesTab; label: string }> = [
  { key: "companies", label: "قائمة الشركات" },
  { key: "requests", label: "طلبات كن شريكا" },
];

export function CompaniesTabs({ activeTab, counts }: CompaniesTabsProps) {
  return (
    <nav
      aria-label="أقسام الشركات"
      className="flex gap-6 border-b border-gray-200 px-6"
    >
      {tabs.map(({ key, label }) => {
        const isActive = key === activeTab;

        return (
          <Link
            key={key}
            href={buildCompaniesHref({ tab: key })}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "-mb-px flex items-center gap-2 border-b-2 pb-3 text-sm transition-colors",
              isActive
                ? "border-[#EEA820] font-bold text-[#101D3A]"
                : "border-transparent text-gray-500 hover:text-[#101D3A]",
            )}
          >
            {label}
            <span
              className={cn(
                "rounded-md px-1.5 py-0.5 text-[10px] font-medium leading-none",
                isActive
                  ? "bg-orange-50 text-brand-orange"
                  : "bg-gray-100 text-gray-600",
              )}
            >
              {counts[key]}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}