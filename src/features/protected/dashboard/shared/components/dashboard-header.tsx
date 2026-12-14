"use client";

import { usePathname } from "next/navigation";
import { UserRound, Wallet } from "lucide-react";

type DashboardHeaderProps = {
  title: string;
  userName?: string;
  /** TODO: replace with the real balance from the wallet service */
  walletBalance?: number;
};

export function DashboardHeader({
  title,
  userName = "محمد مصطفى",
  walletBalance = 23000,
}: DashboardHeaderProps) {
  const pathname = usePathname();
  const isWalletPage = pathname.startsWith("/user-portal/wallet");

  return (
    <header className="flex items-center justify-between gap-4 border-b border-gray-200 pb-4">
      {/* Title / wallet balance */}
      <div>
        <div className="flex items-center gap-2 text-gray-900">
          {isWalletPage && <Wallet size={20} />}
          <h1 className="text-lg font-semibold">
            {isWalletPage ? "رصيد المحفظة" : title}
          </h1>
        </div>

        {isWalletPage && (
          <p className="mt-1 text-sm font-semibold text-brand-orange">
            {walletBalance.toLocaleString("en-US")} ر.س
          </p>
        )}
      </div>

      {/* User */}
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-gray-600">
          <UserRound size={21} />
        </div>

        <div className="leading-tight">
          <p className="text-xs text-brand-orange">مرحبًا</p>
          <p className="text-sm font-medium text-gray-800">{userName}</p>
        </div>
      </div>
    </header>
  );
}