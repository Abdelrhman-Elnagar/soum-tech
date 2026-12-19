import { Fragment } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export type BreadcrumbItem = {
  label: string;
  /** leave it out for the current page (the last item) */
  href?: string;
};

export const AUCTIONS_BREADCRUMB: BreadcrumbItem = {
  label: "المزادات",
  href: "/auctions",
};

/**
 * Breadcrumb for every inner page of the website. "الرئيسية" is added
 * automatically, so a page only passes the rest of its trail, e.g.
 * <WebsiteBreadcrumb items={[AUCTIONS_BREADCRUMB, { label: asset.name }]} />
 * The last item is the current page. Don't use it on the home page.
 */
export function WebsiteBreadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const trail: BreadcrumbItem[] = [{ label: "الرئيسية", href: "/" }, ...items];

  return (
    <nav
      aria-label="مسار الصفحة"
      className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-10"
    >
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-[#101D3A]">
        {trail.map((item, index) => {
          const isLast = index === trail.length - 1;

          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 && (
                <li aria-hidden="true" className="flex">
                  <ChevronLeft size={16} />
                </li>
              )}

              <li>
                {isLast || !item.href ? (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={isLast ? "text-[#1D4ED8]" : undefined}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.href} className="hover:text-[#EEA820]">
                    {item.label}
                  </Link>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
