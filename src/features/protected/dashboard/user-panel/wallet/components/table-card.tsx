"use client";

import type { ReactNode } from "react";

import { ExportButtons } from "../../../../../../features/protected/dashboard/shared/components/export-buttons";
import { exportWallet } from "../services/wallet.service";
import type { WalletStatus } from "../types/wallet.types";

export const statusStyle: Record<WalletStatus, [string, string]> = {
  paid: ["مدفوع", "bg-green-50 text-green-700"],
  processing: ["تحت المعالجة", "bg-violet-50 text-violet-700"],
  cancelled: ["ملغية", "bg-gray-100 text-gray-700"],
};

export function StatusBadge({ status }: { status: WalletStatus }) {
  const [label, color] = statusStyle[status];

  return (
    <span
      className={`inline-block rounded-md px-3 py-1 text-xs font-medium ${color}`}
    >
      ● {label}
    </span>
  );
}

export function TableCard({
  title,
  kind,
  headers,
  toolbar,
  footer,
  children,
}: {
  title: string;
  kind: Parameters<typeof exportWallet>[0];
  headers: string[];
  toolbar?: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 p-5">
        <h2 className="font-bold text-[#101D3A]">{title}</h2>

        {toolbar}

        <ExportButtons onExport={(format) => exportWallet(kind, format)} />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-[#101D3A]">
          <thead className="bg-gray-100/70 text-gray-600">
            <tr>
              {headers.map((header) => (
                <th key={header} className="px-5 py-5 text-start text-sm">
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="[&>tr]:border-b [&>tr]:border-gray-100">
            {children}
          </tbody>
        </table>
      </div>

      {footer}
    </section>
  );
}