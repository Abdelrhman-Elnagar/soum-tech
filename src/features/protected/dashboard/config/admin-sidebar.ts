import {
  Gavel,
  FileText,
  Wallet,
  Users,
  Building2,
  FileSpreadsheet,
  Settings,
  ShieldCheck,
  KeyRound,
} from "lucide-react";

import type { SidebarItem } from "../components/dashboard-sidebar";

// TODO: confirm these routes match your admin-portal folders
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
    icon: Wallet,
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
    icon: Gavel,
  },
  {
    label: "البيانات المالية",
    href: "/admin-portal/financial-data",
    icon: FileSpreadsheet,
  },
  {
    label: "الإعدادات",
    icon: Settings,
    children: [
      {
        label: "الامتياز",
        href: "/admin-portal/settings/privileges",
        icon: ShieldCheck,
      },
      {
        label: "الصلاحيات",
        href: "/admin-portal/settings/permissions",
        icon: KeyRound,
      },
    ],
  },
];