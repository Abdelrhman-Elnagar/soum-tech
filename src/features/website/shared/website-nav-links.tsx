"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "المزادات", href: "/auctions" },
  { label: "تواصل معنا", href: "/contact" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function WebsiteNavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="القائمة الرئيسية"
      className="hidden shrink-0 items-center gap-8 lg:flex"
    >
      {navigationLinks.map((link) => {
        const active = isActivePath(pathname, link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`relative py-1 text-sm transition-colors hover:text-[#EEA820] ${
              active ? "font-bold text-white" : "font-medium text-white/70"
            }`}
          >
            {link.label}

            {active && (
              <span
                aria-hidden="true"
                // className="absolute -bottom-2 left-1/2 h-[2px] w-7 -translate-x-1/2 rounded-full bg-[#EEA820]"
                className="absolute -bottom-2 right-0 h-[3px] w-5 rounded-full bg-[#EEA820]"

              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}