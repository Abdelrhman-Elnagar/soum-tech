"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  CircleCheck,
  CircleX,
  ClipboardList,
  EllipsisVertical,
} from "lucide-react";

import { AnchoredPopover } from "@/features/protected/dashboard/shared/components/anchored-popover";

type WithdrawalActionsMenuProps = {
  iban: string;
  onApprove: () => void;
  onReject: () => void;
};

export function WithdrawalActionsMenu({
  iban,
  onApprove,
  onReject,
}: WithdrawalActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setCopied(false);
  }, []);

  // Show "تم النسخ" for a moment, then close the menu.
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(close, 900);
    return () => clearTimeout(timer);
  }, [copied, close]);

  const copyIban = async () => {
    try {
      await navigator.clipboard.writeText(iban);
      setCopied(true);
    } catch {
      close();
    }
  };

  const run = (action: () => void) => {
    close();
    action();
  };

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        aria-label="العمليات"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-lg p-1.5 text-[#101D3A] transition-colors hover:bg-gray-100"
      >
        <EllipsisVertical size={20} />
      </button>

      <AnchoredPopover
        anchorRef={anchorRef}
        open={open}
        onClose={close}
        align="left"
        label="العمليات"
        className="w-40 overflow-hidden py-1"
      >
        <div role="menu">
          <MenuItem icon={<ClipboardList size={18} />} onClick={copyIban}>
            {copied ? "تم النسخ" : "الايبان"}
          </MenuItem>

          <MenuItem
            icon={<CircleCheck size={18} />}
            onClick={() => run(onApprove)}
          >
            موافقة
          </MenuItem>

          <MenuItem icon={<CircleX size={18} />} onClick={() => run(onReject)}>
            رفض
          </MenuItem>
        </div>
      </AnchoredPopover>
    </>
  );
}

function MenuItem({
  icon,
  onClick,
  children,
}: {
  icon: ReactNode;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className="flex h-10 w-full items-center gap-3 px-4 text-sm text-gray-600 transition-colors hover:bg-gray-50"
    >
      {icon}
      {children}
    </button>
  );
}