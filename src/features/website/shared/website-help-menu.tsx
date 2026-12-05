"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CircleHelp, MessageCircleQuestion, ScrollText } from "lucide-react";

const helpLinks = [
  { label: "الشروط والأحكام", href: "/terms", icon: ScrollText },
  { label: "الأسئلة الشائعة", href: "/faq", icon: MessageCircleQuestion },
];

export function WebsiteHelpMenu() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="المساعدة"
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-[#EEA820]"
      >
        <CircleHelp size={22} />
      </button>

      {open && (
        <ul
          role="menu"
          className="absolute left-0 top-full z-50 mt-3 w-50 overflow-hidden rounded-xl bg-white py-2 shadow-[0_10px_30px_rgba(16,29,58,0.2)]"
        >
          {helpLinks.map(({ label, href, icon: Icon }) => (
            <li key={href} role="none">
              <Link
                href={href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-4  px-4 py-2.5 text-sm font-medium text-[#101D3A] transition-colors hover:bg-[#F6F7FA] hover:text-[#EEA820]"
              >
                <Icon size={22} className="shrink-0" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}