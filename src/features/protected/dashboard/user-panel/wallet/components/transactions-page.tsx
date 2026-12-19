import Link from "next/link";

import { DashboardPagination } from "../../../../../../features/protected/dashboard/shared/components/dashboard-pagination";
import { getTransactions, getWalletSummary } from "../services/wallet.service";
import { TableCard } from "./table-card";
import { cell, money } from "../utils/wallet-formatters";
import { WalletActions } from "./wallet-actions";

export async function TransactionsPage({ page }: { page: number }) {
  const [summary, result] = await Promise.all([getWalletSummary(), getTransactions(page)]);
  const cards = [
    ["إجمالي الرصيد المتاح", summary.available, "border-[#56B83B]"],
    ["مبالغ معلقة في المزادات", summary.held, "border-brand-navy"],
  ] as const;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {cards.map(([label, value, border]) => (
          <div key={label} className={`rounded-xl border-t-4 bg-white p-5 shadow-sm ${border}`}>
            <h2 className="font-bold text-[#101D3A]">{label}</h2>
            <p className="mt-8 text-2xl font-bold text-[#101D3A]">{value.toLocaleString("en-US")} ر.س</p>
          </div>
        ))}
      </div>

      <WalletActions available={summary.available} />

      <TableCard title="تفاصيل المعاملات" kind="transactions" headers={["التاريخ", "بيانات المعاملة", "دائن", "مدين", "رصيد"]}
        footer={<DashboardPagination page={result.page} pageCount={result.pageCount} className="px-6 py-4"
          buildHref={(p) => `/user-portal/wallet/transactions?page=${p}`} />}>
        {result.items.map((t) => (
          <tr key={t.id}>
            <td className={cell} dir="ltr">{t.date}</td>
            <td className={cell}>{t.description}</td>
            <td className={`${cell} text-[#56B83B]`}>{t.credit && money(t.credit)}</td>
            <td className={`${cell} text-[#E5482D]`}>{t.debit && money(t.debit)}</td>
            <td className={cell}>{money(t.balance)}</td>
          </tr>
        ))}
      </TableCard>

      <p className="mt-6 text-xs text-gray-500">
        * في حال تم الدفع ولم يتم شحن المحفظة خلال 15-20 دقيقة من وقت الدفع يرجى{" "}
        <Link href="/contact" className="font-bold text-[#EEA820]">التواصل معنا</Link>
      </p>
    </>
  );
}
