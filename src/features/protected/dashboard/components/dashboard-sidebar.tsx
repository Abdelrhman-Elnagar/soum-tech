"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronUp, LogOut, type LucideIcon } from "lucide-react";

import logo from "@/assets/logos/soumtech-logo.svg";

export type SidebarItem = {
  label: string;
  href?: string;
  icon: LucideIcon;
  /** true = active only on the exact path (home, dashboard root) */
  exact?: boolean;
  children?: SidebarItem[];
};

type DashboardSidebarProps = {
  items: SidebarItem[];
  onNavigate?: () => void;
  onLogout?: () => void;
};

const baseItem =
  "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors";
const activeItem = "bg-white font-semibold text-brand-orange";
const idleItem = "text-white hover:bg-white/10";

export function DashboardSidebar({
  items,
  onNavigate,
  onLogout,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const isActive = (item: SidebarItem) => {
    const { href, exact } = item;
    if (!href || href === "#") return false;
    if (exact) return pathname === href;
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
    <aside className="flex h-full w-64 shrink-0 flex-col bg-brand-navy text-white lg:bg-transparent">
      {/* Logo */}
      <div className="flex h-24 shrink-0 items-center justify-center">
        <Image src={logo} alt="سومتك" priority className="h-12 w-auto" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">        {items.map((item) => {
          const Icon = item.icon;
          const hasChildren = Boolean(item.children?.length);
          const hasActiveChild = item.children?.some(isActive);
          const isExpanded =
            expandedItems.includes(item.label) || Boolean(hasActiveChild);

          return (
            <div key={item.label}>
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => toggleItem(item.label)}
                  aria-expanded={isExpanded}
                  className={`${baseItem} justify-between ${
                  hasActiveChild
                    ? activeItem
                    : isExpanded
                      ? "bg-white/10 text-white"
                      : idleItem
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
                  onClick={onNavigate}
                  aria-current={isActive(item) ? "page" : undefined}
                  className={`${baseItem} ${
                    isActive(item) ? activeItem : idleItem
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              )}

              {hasChildren && isExpanded && (
                <div className="mt-1 space-y-1 rounded-xl bg-black/20 p-2">
                  {item.children?.map((child) => {
                    const ChildIcon = child.icon;
                    const childActive = isActive(child);

                    return (
                      <Link
                        key={child.label}
                        href={child.href ?? "#"}
                        onClick={onNavigate}
                        aria-current={childActive ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-xs transition-colors ${
                          childActive
                            ? "bg-brand-orange/15 font-semibold text-brand-orange"
                            : "text-white/80 hover:bg-white/10 hover:text-white"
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

        {/* Logout */}
        <button
          type="button"
          onClick={onLogout}
          className={`${baseItem} ${idleItem}`}
        >
          <LogOut size={18} />
          تسجيل الخروج
        </button>
      </nav>
    </aside>
  );
}