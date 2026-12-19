import { DashboardPagination } from "../../../../../../features/protected/dashboard/shared/components/dashboard-pagination";
import { getWalletWithdrawals } from "../services/wallet.service";
import { StatusBadge, TableCard } from "./table-card";
import { cell, money } from "../utils/wallet-formatters";

export async function WithdrawalsPage({ page }: { page: number }) {
  const result = await getWalletWithdrawals(page);

  return (
    <TableCard title="تفاصيل السحب" kind="withdrawals" headers={["اسم الحساب", "اسم البنك", "الايبان", "المبلغ", "الحالة"]}
      footer={<DashboardPagination page={result.page} pageCount={result.pageCount} className="px-6 py-4"
        buildHref={(p) => `/user-portal/wallet/withdrawals?page=${p}`} />}>
      {result.items.map((w) => (
        <tr key={w.id}>
          <td className={cell}>{w.accountName}</td>
          <td className={cell}>{w.bankName}</td>
          <td className={cell} dir="ltr">{w.iban}</td>
          <td className={cell}>{money(w.amount)}</td>
          <td className={cell}><StatusBadge status={w.status} /></td>
        </tr>
      ))}
    </TableCard>
  );
}
