
import {
  Gavel,
  FileText,
  Banknote,
  Users,
  Building2,
  TrendingUp,
  Settings,
  Award,
  ShieldCheck,
} from "lucide-react";

import type { SidebarItem } from "../components/dashboard-sidebar";

export const adminSidebarItems: SidebarItem[] = [
  {
    label: "قائمة المزادات",
    href: "/admin-portal/auctions",
    icon: Gavel,
  },
  {
    label: "الفواتير",
    href: "/admin-portal/invoices",
    icon: FileText,
  },
  {
    label: "طلبات السحب",
    href: "/admin-portal/withdrawals",
    icon: Banknote,
  },
  {
    label: "قائمة الموظفين",
    href: "/admin-portal/employees",
    icon: Users,
  },
  {
    label: "قائمة الشركات",
    href: "/admin-portal/companies",
    icon: Building2,
  },
  {
    label: "المزايدات",
    href: "/admin-portal/bids",
    icon: TrendingUp,
  },
  {
    label: "البيانات المالية",
    href: "/admin-portal/financial-data",
    icon: Banknote,
  },
  {
    label: "الإعدادات",
    icon: Settings,
    children: [
      {
        label: "الامتياز",
        href: "/admin-portal/settings/privileges",
        icon: Award,
      },
      {
        label: "الصلاحيات",
        href: "/admin-portal/settings/permissions",
        icon: ShieldCheck,
      },
    ],
  },
];
