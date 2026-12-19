"use client";

import { useRef, useState } from "react";
import { ClipboardList, EllipsisVertical } from "lucide-react";

import { AnchoredPopover } from "../../../../../../features/protected/dashboard/shared/components/anchored-popover";
import type { WalletInvoice } from "../types/wallet.types";
import { BillModal } from "./bill-modal";

export function ReceiptMenu({ invoice }: { invoice: WalletInvoice }) {
  const [open, setOpen] = useState(false);
  const [showBill, setShowBill] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button ref={ref} type="button" aria-label="العمليات" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg p-1.5 hover:bg-gray-100">
        <EllipsisVertical size={20} />
      </button>
      <AnchoredPopover anchorRef={ref} open={open} onClose={() => setOpen(false)} align="left" label="العمليات" className="w-40 py-1">
        <button type="button" onClick={() => { setOpen(false); setShowBill(true); }} className="flex h-10 w-full items-center gap-3 px-4 text-sm text-gray-600 hover:bg-gray-50">
          <ClipboardList size={18} />
          الايصال
        </button>
      </AnchoredPopover>
      {showBill && (
        <BillModal onClose={() => setShowBill(false)}
          bill={{ biller: "إيداعات", billerCode: "434", number: invoice.number, amount: invoice.amount }} />
      )}
    </>
  );
}
