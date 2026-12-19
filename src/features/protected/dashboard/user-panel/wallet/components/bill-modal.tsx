"use client";

import { UserModalActions, UserModalShell } from "../../../../../../features/protected/dashboard/admin-panel/users/components/user-modal-shell";
import type { Bill } from "../types/wallet.types";

/** مؤقتًا ملف نصي، لحين توفر PDF من الـ Backend */
function download(rows: string[][], number: string) {
  const url = URL.createObjectURL(new Blob([rows.map((r) => r.join(": ")).join("\n")], { type: "text/plain;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `invoice-${number}.txt` });
  link.click();
  URL.revokeObjectURL(url);
}

export function BillModal({ bill, onClose }: { bill: Bill; onClose: () => void }) {
  const rows = [
    ["المفوتر", bill.biller],
    ["رقم المفوتر", bill.billerCode],
    ["رقم الفاتورة", bill.number],
    ["مبلغ الفاتورة", `${bill.amount.toFixed(2)} ريال`],
  ];

  return (
    <UserModalShell titleId="bill-title" title="فاتورة سداد" isLoading={false} onCancel={onClose}>
      <dl className="mt-6 space-y-4 rounded-xl border border-gray-100 p-6">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 text-sm">
            <dt className="text-gray-500">{label} :</dt>
            <dd className="font-bold text-[#101D3A]">{value}</dd>
          </div>
        ))}
      </dl>
      <UserModalActions confirmLabel="تنزيل" loadingLabel="" isLoading={false}
        onConfirm={() => download(rows, bill.number)} onCancel={onClose} />
    </UserModalShell>
  );
}
