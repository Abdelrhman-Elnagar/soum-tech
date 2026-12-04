
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navigationLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "المزادات", href: "/auctions" },
  { label: "تواصل معنا", href: "/contact" },
];

export function WebsiteMobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={isOpen}
        aria-controls="website-mobile-navigation"
        className="inline-flex size-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div
          id="website-mobile-navigation"
          className="absolute left-0 top-full z-50 mt-3 w-[min(90vw,320px)] rounded-xl border border-white/10 bg-[#142344] p-4 shadow-xl"
        >
          <nav aria-label="القائمة الرئيسية">
            <ul className="flex flex-col gap-1">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="block rounded-lg px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              <li className="mt-2 border-t border-white/10 pt-3">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="block rounded-lg bg-[#EEA820] px-4 py-3 text-center text-sm font-semibold text-[#142344] transition-colors hover:bg-[#f5b83f]"
                >
                  تسجيل الدخول
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
