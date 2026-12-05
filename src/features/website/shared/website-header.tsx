import Image from "next/image";
import Link from "next/link";
import { CircleUser } from "lucide-react";

import soumtechLogo from "@/assets/logos/soumtech-logo.svg";

import { WebsiteHelpMenu } from "./website-help-menu";
import { WebsiteMobileMenu } from "./website-mobile-menu";
import { WebsiteNavLinks } from "./website-nav-links";

export function WebsiteHeader() {
  return (
    <header className="relative z-40 w-full bg-[#171D5B] text-white">
      <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:min-h-[88px] lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          aria-label="SoumTech - الصفحة الرئيسية"
          className="relative flex shrink-0 items-center lg:flex-1"
        >
          <Image
            src={soumtechLogo}
            alt="SoumTech"
            className="h-auto w-[42px] object-contain sm:w-[60px] lg:w-[80px]"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <WebsiteNavLinks />

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center justify-end gap-6 lg:flex lg:flex-1">
          <WebsiteHelpMenu />

          <Link
            href="/login"
            // className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EEA820] px-5 py-3 text-sm font-semibold text-white/90 transition-colors hover:bg-[#f5b83f]"
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-[#EEA820]"
            
          >
            <CircleUser size={22} />
            تسجيل الدخول
          </Link>
        </div>

        {/* Mobile Navigation */}
        <WebsiteMobileMenu />
      </div>
    </header>
  );
}