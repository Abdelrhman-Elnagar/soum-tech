"use client";

import { PROFILE_AVATAR_URL } from "../config/profile-images";
import { usePathname } from "next/navigation";
import { UserRound, Wallet } from "lucide-react";

import { SafeImage } from "./safe-image";

import type { DashboardUserSummary } from "../types/user-summary.types";

type DashboardHeaderProps = {
  title: string;
  /** TODO: comes from the portal layout (session + wallet services) */
  user?: Partial<DashboardUserSummary>;
};

export function DashboardHeader({ title, user }: DashboardHeaderProps) {
  const pathname = usePathname();
  // The wallet balance is part of the header on every user-portal page
  const isUserPortal = pathname.startsWith("/user-portal");

  const name = user?.name ?? "محمد مصطفى";
  const walletBalance = user?.walletBalance ?? 0;

  return (
    <header className="flex items-center justify-between gap-4 border-b border-gray-200 pb-4">
      {/* Title / wallet balance */}
      <div>
        <div className="flex items-center gap-2 text-gray-900">
          {isUserPortal && <Wallet size={20} />}
          <h1 className="text-lg font-semibold">
            {isUserPortal ? "رصيد المحفظة" : title}
          </h1>
        </div>

        {isUserPortal && (
          <p className="mt-1 text-sm font-semibold text-brand-orange">
            {walletBalance.toLocaleString("en-US")} ر.س
          </p>
        )}
      </div>

      {/* User */}
      <div className="flex items-center gap-3">
        <SafeImage
          src={user?.avatarUrl ?? PROFILE_AVATAR_URL}
          alt={name}
          className="size-10 rounded-full object-cover ring-2 ring-brand-orange/70"
          fallback={
            <div className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-gray-600">
              <UserRound size={21} />
            </div>
          }
        />

        <div className="leading-tight">
          <p className="text-xs text-brand-orange">مرحبًا</p>
          <p className="text-sm font-medium text-gray-800">{name}</p>
        </div>
      </div>
    </header>
  );
}
