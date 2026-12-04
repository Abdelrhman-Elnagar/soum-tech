
import Image from "next/image";
import Link from "next/link";
import soumtechLogo from "@/assets/logos/soumtech-logo.svg";

import { WebsiteMobileMenu } from "./website-mobile-menu";

const navigationLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "المزادات", href: "/auctions" },
  { label: "تواصل معنا", href: "/contact" },
];

export function WebsiteHeader() {
  return (
    <header className="relative z-40 w-full bg-[#171D5B] text-white">
      <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:min-h-[88px] lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          aria-label="SoumTech - الصفحة الرئيسية"
          className="relative flex shrink-0 items-center"
        >
          <Image
            src={soumtechLogo}
            alt="SoumTech"
            // width={130}
            // height={28}
            className="h-auto w-[42px] object-contain sm:w-[60px] lg:w-[80px]"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="القائمة الرئيسية"
          className="hidden items-center gap-8 lg:flex"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/90 transition-colors hover:text-[#EEA820]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Login */}
        <Link
          href="/login"
          className="hidden shrink-0 items-center justify-center rounded-lg bg-[#EEA820] px-6 py-3 text-sm font-semibold text-[#142344] transition-colors hover:bg-[#f5b83f] lg:inline-flex"
        >
          تسجيل الدخول
        </Link>

        {/* Mobile Navigation */}
        <WebsiteMobileMenu />
      </div>
    </header>
  );
}
