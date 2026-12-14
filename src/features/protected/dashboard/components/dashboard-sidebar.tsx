
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  type LucideIcon,
} from "lucide-react";

export type SidebarItem = {
  label: string;
  href?: string;
  icon: LucideIcon;
  children?: SidebarItem[];
};

type DashboardSidebarProps = {
  items: SidebarItem[];
  onNavigate?: () => void;
};

export function DashboardSidebar({
  items,
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname();

  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const isActive = (href?: string) => {
    if (!href || href === "#") return false;

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const toggleItem = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col bg-[#1B205B] text-white">
      {/* Logo */}
      <div className="flex h-20 shrink-0 items-center justify-center border-b border-white/10">
        <span className="text-xl font-bold">SOUMTECH</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto p-3">
        {items.map((item) => {
          const Icon = item.icon;
          const hasChildren = Boolean(item.children?.length);

          const hasActiveChild = item.children?.some((child) =>
            isActive(child.href)
          );

          const isExpanded =
            expandedItems.includes(item.label) || Boolean(hasActiveChild);

          const active = isActive(item.href);

          return (
            <div key={item.label}>
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => toggleItem(item.label)}
                  aria-expanded={isExpanded}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm transition-colors ${
                    hasActiveChild
                      ? "bg-white/15 text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={18} />
                    {item.label}
                  </span>

                  {isExpanded ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </button>
              ) : (
                <Link
                  href={item.href ?? "#"}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
                    active
                      ? "bg-[#EEA820] font-semibold text-[#1B205B]"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              )}

              {hasChildren && isExpanded && (
                <div className="mr-5 mt-1 space-y-1 border-r border-white/20 pr-3">
                  {item.children?.map((child) => {
                    const ChildIcon = child.icon;
                    const childActive = isActive(child.href);

                    return (
                      <Link
                        key={child.label}
                        href={child.href ?? "#"}
                        aria-current={childActive ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-xs transition-colors ${
                          childActive
                            ? "bg-white/15 font-semibold text-white"
                            : "text-white/70 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <ChildIcon size={15} />
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
