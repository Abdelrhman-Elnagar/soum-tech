"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { EllipsisVertical, Pencil, Trash2, Wallet } from "lucide-react";

import { AnchoredPopover } from "@/features/protected/dashboard/shared/components/anchored-popover";

type UserActionsMenuProps = {
  onEdit: () => void;
  onWithdraw: () => void;
  onDelete: () => void;
};

export function UserActionsMenu({
  onEdit,
  onWithdraw,
  onDelete,
}: UserActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  const run = (action: () => void) => {
    close();
    action();
  };

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        aria-label="التحكم"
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
        label="التحكم"
        className="w-44 overflow-hidden py-1"
      >
        <div role="menu">
          <MenuItem icon={<Pencil size={18} />} onClick={() => run(onEdit)}>
            تعديل
          </MenuItem>

          <MenuItem icon={<Wallet size={18} />} onClick={() => run(onWithdraw)}>
            سحب رصيد
          </MenuItem>

          <MenuItem
            icon={<Trash2 size={18} />}
            onClick={() => run(onDelete)}
            danger
          >
            حذف
          </MenuItem>
        </div>
      </AnchoredPopover>
    </>
  );
}

function MenuItem({
  icon,
  onClick,
  danger,
  children,
}: {
  icon: ReactNode;
  onClick: () => void;
  danger?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={`flex h-10 w-full items-center gap-3 px-4 text-sm transition-colors hover:bg-gray-50 ${
        danger ? "text-[#E5372E]" : "text-gray-600"
      }`}
    >
      {icon}
      {children}
    </button>
  );
}