"use client";

import { Search } from "lucide-react";

import { exportInvoices } from "../services/invoices-admin.service";
import { INVOICES_BASE_PATH } from "../utils/invoices-search-params";

import type { InvoiceExportFormat } from "../types/invoice.types";

type InvoicesToolbarProps = {
  /** current search term (from the URL) */
  query: string;
};

export function InvoicesToolbar({ query }: InvoicesToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4 px-6 py-5">
      <h2 className="text-lg font-bold text-[#101D3A]">تفاصيل الفاتورة</h2>

      {/* Plain GET form: the term goes in the URL and the server filters */}
      <form
        key={query}
        method="get"
        action={INVOICES_BASE_PATH}
        role="search"
        className="w-full min-w-60 max-w-[400px] flex-1 sm:w-auto"
      >
        <label className="flex h-11 items-center gap-2 rounded-lg border border-gray-300 px-3 focus-within:border-[#EEA820]">
          <Search size={18} className="shrink-0 text-gray-500" />
          <input
            type="search"
            name="q"
            defaultValue={query}
            aria-label="بحث برقم الفاتورة"
            placeholder="بحث برقم الفاتورة..."
            className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </label>
      </form>

      <div className="ms-auto flex items-center gap-3">
        <ExportButton
          format="xls"
          label="تصدير Excel"
          colorClass="bg-[#1D7A45]"
          query={query}
        />
        <ExportButton
          format="pdf"
          label="تصدير PDF"
          colorClass="bg-[#E8262B]"
          query={query}
        />
      </div>
    </div>
  );
}

function ExportButton({
  format,
  label,
  colorClass,
  query,
}: {
  format: InvoiceExportFormat;
  label: string;
  colorClass: string;
  query: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => exportInvoices(format, { q: query })}
      className={`flex h-10 w-8 items-center justify-center rounded-md text-[9px] font-bold uppercase text-white transition-opacity hover:opacity-85 ${colorClass}`}
    >
      {format}
    </button>
  );
}