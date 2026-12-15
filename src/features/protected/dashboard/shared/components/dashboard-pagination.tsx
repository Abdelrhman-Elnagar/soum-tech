import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type DashboardPaginationProps = {
  page: number;
  pageCount: number;
  buildHref: (page: number) => string;
  className?: string;
};

/** 1 2 3 … 8 9 10 — first 3, last 3 and the neighbours of the current page. */
function getPageItems(current: number, total: number) {
  const pages = [
    ...new Set(
      [1, 2, 3, total - 2, total - 1, total, current - 1, current, current + 1]
        .filter((p) => p >= 1 && p <= total),
    ),
  ].sort((a, b) => a - b);

  const items: Array<number | "ellipsis"> = [];
  pages.forEach((p, index) => {
    if (index > 0 && p - pages[index - 1] > 1) items.push("ellipsis");
    items.push(p);
  });

  return items;
}

const navButton =
  "inline-flex h-10 items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-[#101D3A] transition-colors";

export function DashboardPagination({
  page,
  pageCount,
  buildHref,
  className,
}: DashboardPaginationProps) {
  if (pageCount <= 1) return null;

  const hasPrevious = page > 1;
  const hasNext = page < pageCount;

  return (
    <nav
      aria-label="التنقل بين الصفحات"
      className={cn("flex items-center justify-between gap-3 px-2 pt-5", className)}
    >
      {hasPrevious ? (
        <Link href={buildHref(page - 1)} className={cn(navButton, "hover:bg-gray-50")}>
          <ArrowRight size={16} />
          السابق
        </Link>
      ) : (
        <span aria-disabled="true" className={cn(navButton, "opacity-40")}>
          <ArrowRight size={16} />
          السابق
        </span>
      )}

      <ul className="flex items-center gap-1">
        {getPageItems(page, pageCount).map((item, index) =>
          item === "ellipsis" ? (
            <li key={`ellipsis-${index}`} className="px-3 text-sm text-gray-500">
              ...
            </li>
          ) : (
            <li key={item}>
              <Link
                href={buildHref(item)}
                aria-current={item === page ? "page" : undefined}
                className={cn(
                  "flex size-10 items-center justify-center rounded-lg text-sm transition-colors",
                  item === page
                    ? "bg-amber-50 font-medium text-[#EEA820]"
                    : "text-gray-600 hover:bg-gray-100",
                )}
              >
                {item}
              </Link>
            </li>
          ),
        )}
      </ul>

      {hasNext ? (
        <Link href={buildHref(page + 1)} className={cn(navButton, "hover:bg-gray-50")}>
          التالي
          <ArrowLeft size={16} />
        </Link>
      ) : (
        <span aria-disabled="true" className={cn(navButton, "opacity-40")}>
          التالي
          <ArrowLeft size={16} />
        </span>
      )}
    </nav>
  );
}