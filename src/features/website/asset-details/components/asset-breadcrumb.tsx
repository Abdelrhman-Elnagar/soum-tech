import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function AssetBreadcrumb({ title }: { title: string }) {
  return (
    <nav aria-label="مسار الصفحة" className="py-8">
      <ol className="flex flex-wrap items-center gap-3 text-sm font-semibold text-[#101D3A]">
        <li>
          <Link href="/" className="hover:text-[#EEA820]">
            الرئيسية
          </Link>
        </li>

        <ChevronLeft size={16} aria-hidden="true" />

        <li>
          <Link href="/auctions" className="hover:text-[#EEA820]">
            المزادات
          </Link>
        </li>

        <ChevronLeft size={16} aria-hidden="true" />

        <li aria-current="page" className="text-[#1D4ED8]">
          {title}
        </li>
      </ol>
    </nav>
  );
}
