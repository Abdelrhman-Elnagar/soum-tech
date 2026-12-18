import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { AuctionStatus } from "../types/auction.types";

type AuctionsPaginationProps = {
  currentPage: number;
  totalPages: number;
  /** adds ?tab=... (auctions list) */
  tab?: AuctionStatus;
  basePath?: string;
  /** extra params kept on every link, e.g. { view: "cards" } */
  query?: Record<string, string>;
  /** replaces the default outer spacing ("mt-10") */
  className?: string;
};

function getPageItems(current: number, total: number): (number | "gap")[] {
  const pages = new Set<number>([
    1, 2, 3,
    total - 2, total - 1, total,
    current - 1, current, current + 1,
  ]);

  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);

  const items: (number | "gap")[] = [];

  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) items.push("gap");
    items.push(page);
  });

  return items;
}

const edgeClass =
  "inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-medium";

export function AuctionsPagination({
  currentPage,
  totalPages,
  tab,
  basePath = "/auctions",
  query,
  className = "mt-10",
}: AuctionsPaginationProps) {
  if (totalPages <= 1) return null;

  const buildHref = (page: number) => {
    const params = new URLSearchParams();

    if (tab) params.set("tab", tab);
    Object.entries(query ?? {}).forEach(([key, value]) =>
      params.set(key, value),
    );
    if (page > 1) params.set("page", String(page));

    const search = params.toString();
    return search ? `${basePath}?${search}` : basePath;
  };

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <nav
      aria-label="ترقيم الصفحات"
      className={`flex items-center justify-between gap-3 ${className}`}
    >
      {/* السابق */}
      {hasPrev ? (
        <Link
          href={buildHref(currentPage - 1)}
          scroll={false}
          className={`${edgeClass} text-[#101D3A] hover:border-[#EEA820] hover:text-[#EEA820]`}
        >
          <ChevronRight size={14} />
          السابق
        </Link>
      ) : (
        <span aria-disabled="true" className={`${edgeClass} text-gray-300`}>
          <ChevronRight size={14} />
          السابق
        </span>
      )}

      {/* الأرقام */}
      <ul className="flex items-center gap-1.5">
        {getPageItems(currentPage, totalPages).map((item, index) =>
          item === "gap" ? (
            <li
              key={`gap-${index}`}
              aria-hidden="true"
              className="px-1 text-xs text-gray-400"
            >
              …
            </li>
          ) : (
            <li key={item}>
              <Link
                href={buildHref(item)}
                scroll={false}
                aria-current={item === currentPage ? "page" : undefined}
                className={`flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-xs tabular-nums transition-colors ${
                  item === currentPage
                    ? "bg-[#FBEFD3] font-bold text-[#101D3A]"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {item}
              </Link>
            </li>
          ),
        )}
      </ul>

      {/* التالي */}
      {hasNext ? (
        <Link
          href={buildHref(currentPage + 1)}
          scroll={false}
          className={`${edgeClass} text-[#101D3A] hover:border-[#EEA820] hover:text-[#EEA820]`}
        >
          التالي
          <ChevronLeft size={14} />
        </Link>
      ) : (
        <span aria-disabled="true" className={`${edgeClass} text-gray-300`}>
          التالي
          <ChevronLeft size={14} />
        </span>
      )}
    </nav>
  );
}
