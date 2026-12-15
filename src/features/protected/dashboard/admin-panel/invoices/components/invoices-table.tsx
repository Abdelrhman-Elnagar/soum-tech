"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";

import { payInvoice } from "../services/invoices-admin.service";
import {
  formatInvoiceAmount,
  formatInvoiceDateTime,
  invoiceStatusConfig,
} from "../utils/invoice-format";

import { PayInvoiceModal } from "./pay-invoice-modal";

import type { Invoice, InvoiceStatus } from "../types/invoice.types";

type InvoicesTableProps = {
  invoices: Invoice[];
};

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";

export function InvoicesTable({ invoices }: InvoicesTableProps) {
  const [rows, setRows] = useState(invoices);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [isPaying, setIsPaying] = useState(false);

  const payingInvoice = rows.find((row) => row.id === payingId) ?? null;

  const confirmPayment = async () => {
    if (!payingInvoice) return;

    setIsPaying(true);
    try {
      const response = await payInvoice(payingInvoice.id);

      if (response.success) {
        setRows((prev) =>
          prev.map((row) =>
            row.id === payingInvoice.id
              ? { ...row, status: "paid", paymentDate: response.paidAt }
              : row,
          ),
        );
        setPayingId(null);
      }
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] border-collapse">
          <thead className="bg-gray-100/70">
            <tr>
              <th className={`${th} ps-6`}>رقم الفاتورة</th>
              <th className={th}>الاسم</th>
              <th className={th}>التاريخ</th>
              <th className={th}>المبلغ</th>
              <th className={th}>التاريخ الدفع</th>
              <th className={th}>الحالة</th>
              <th className={`${th} pe-6`}>
                <span className="sr-only">الإجراءات</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="py-12 text-center text-sm text-gray-400">
                  لا توجد فواتير مطابقة للبحث
                </td>
              </tr>
            )}

            {rows.map((invoice) => (
              <tr
                key={invoice.id}
                className="border-b border-gray-100 last:border-b-0"
              >
                <td className={`${td} ps-6`}>
                  <span dir="ltr">{invoice.number}</span>
                </td>
                <td className={td}>{invoice.name}</td>
                <td className={td}>
                  <span dir="ltr">{formatInvoiceDateTime(invoice.date)}</span>
                </td>
                <td className={td}>
                  <span dir="ltr">{formatInvoiceAmount(invoice.amount)}</span>
                </td>
                <td className={td}>
                  {invoice.paymentDate ? (
                    <span dir="ltr">
                      {formatInvoiceDateTime(invoice.paymentDate)}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
                <td className={td}>
                  <InvoiceStatusBadge status={invoice.status} />
                </td>
                <td className={`${td} pe-6`}>
                  {invoice.status === "pending" && (
                    <button
                      type="button"
                      onClick={() => setPayingId(invoice.id)}
                      className="inline-flex h-10 w-28 items-center justify-center gap-2 rounded-lg bg-[#EEA820] text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      دفع
                      <CreditCard size={18} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PayInvoiceModal
        invoice={payingInvoice}
        isLoading={isPaying}
        onConfirm={confirmPayment}
        onCancel={() => setPayingId(null)}
      />
    </>
  );
}

function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  const config = invoiceStatusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium ${config.badgeClass}`}
    >
      <span className={`size-1.5 rounded-full ${config.dotClass}`} />
      {config.label}
    </span>
  );
}