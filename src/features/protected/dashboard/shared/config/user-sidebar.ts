import {
  Home,
  Command,
  Heart,
  Gavel,
  Wallet,
  ArrowLeftRight,
  Banknote,
  FileText,
  TrendingUp,
  Settings,
  Building2,
} from "lucide-react";

import type { SidebarItem } from "../components/dashboard-sidebar";

export const userSidebarItems: SidebarItem[] = [
  {
    label: "الرئيسية",
    href: "/",
    icon: Home,
    exact: true,
  },
  {
    label: "لوحة التحكم",
    href: "/user-portal",
    icon: Command,
    exact: true,
  },
  {
    label: "المزادات المسجلة",
    href: "/user-portal/registered-auctions",
    icon: Heart,
  },
  {
    label: "محفظتي",
    icon: Wallet,
    children: [
      {
        label: "العمليات",
        href: "/user-portal/wallet/transactions",
        icon: ArrowLeftRight,
      },
      {
        label: "طلبات السحب",
        href: "/user-portal/wallet/withdrawals",
        icon: Banknote,
      },
      {
        label: "الفواتير",
        href: "/user-portal/wallet/invoices",
        icon: FileText,
      },
    ],
  },
  {
    label: "شركاتي",
    href: "/user-portal/my-companies",
    icon: Building2,
  },
  {
    label: "سوماتي الحالية",
    href: "/user-portal/current-bids",
    icon: TrendingUp,
  },
  {
    label: "مزاداتي",
    href: "/user-portal/my-auctions",
    icon: Gavel,
  },
  {
    label: "الإعدادات",
    href: "/user-portal/settings",
    icon: Settings,
  },
];
