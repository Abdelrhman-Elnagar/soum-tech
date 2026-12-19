import { DashboardPagination } from "../../../../../../features/protected/dashboard/shared/components/dashboard-pagination";
import { getWalletInvoices } from "../services/wallet.service";
import { ReceiptMenu } from "./receipt-menu";
import { StatusBadge, TableCard } from "./table-card";
import { cell, money } from "../utils/wallet-formatters";
const PATH = "/user-portal/wallet/invoices";

export async function InvoicesPage({ page, query }: { page: number; query: string }) {
  const result = await getWalletInvoices(page, query);

  return (
    <TableCard title="تفاصيل الفاتورة" kind="invoices" headers={["رقم الفاتورة", "التاريخ", "المبلغ", "تاريخ الدفع", "الحالة", "العمليات"]}
      toolbar={
        <form action={PATH} className="w-full max-w-sm">
          <input key={query} name="q" type="search" defaultValue={query} placeholder="بحث برقم الفاتورة..." aria-label="بحث برقم الفاتورة"
            className="h-11 w-full rounded-lg border border-gray-200 px-4 text-sm outline-none focus:border-[#EEA820]" />
        </form>
      }
      footer={<DashboardPagination page={result.page} pageCount={result.pageCount} className="px-6 py-4"
        buildHref={(p) => `${PATH}?${new URLSearchParams({ page: String(p), ...(query && { q: query }) })}`} />}>
      {!result.items.length && <tr><td colSpan={6} className="py-12 text-center text-sm text-gray-400">لا توجد فواتير مطابقة</td></tr>}
      {result.items.map((invoice) => (
        <tr key={invoice.id}>
          <td className={cell} dir="ltr">{invoice.number}</td>
          <td className={cell} dir="ltr">{invoice.date}</td>
          <td className={cell}>{money(invoice.amount)}</td>
          <td className={cell} dir="ltr">{invoice.paidAt}</td>
          <td className={cell}><StatusBadge status={invoice.status} /></td>
          <td className={cell}><ReceiptMenu invoice={invoice} /></td>
        </tr>
      ))}
    </TableCard>
  );
}
