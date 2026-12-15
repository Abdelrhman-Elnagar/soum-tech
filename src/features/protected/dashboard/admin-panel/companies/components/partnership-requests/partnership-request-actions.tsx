"use client";

import { useCallback, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CircleCheck, CircleX, EllipsisVertical } from "lucide-react";

import { cn } from "@/lib/utils";

import { updatePartnershipRequestStatus } from "../../services/partnership-admin.service";
import { buildCompaniesHref } from "../../utils/companies-search-params";

import { AnchoredPopover } from "./anchored-popover";

import type { PartnershipRequestStatus } from "../../types/partnership-request.types";

/* ---------- Row menu (قبول / رفض) ---------- */

type PartnershipRequestMenuProps = {
  status: PartnershipRequestStatus;
  onAccept: () => void;
  onReject: () => void;
};

export function PartnershipRequestMenu({
  status,
  onAccept,
  onReject,
}: PartnershipRequestMenuProps) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  // Only new requests can be decided on.
  const canDecide = status === "new";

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
        className="w-50 overflow-hidden py-1"
      >
        <div role="menu">
          <MenuItem
            tone="success"
            disabled={!canDecide}
            onClick={() => run(onAccept)}
            icon={<CircleCheck size={20} />}
          >
            قبول
          </MenuItem>

          <MenuItem
            tone="danger"
            disabled={!canDecide}
            onClick={() => run(onReject)}
            icon={<CircleX size={20} />}
          >
            رفض
          </MenuItem>
        </div>
      </AnchoredPopover>
    </>
  );
}

function MenuItem({
  tone,
  disabled,
  onClick,
  icon,
  children,
}: {
  tone: "success" | "danger";
  disabled?: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex h-12 w-full items-center gap-3 px-5 text-sm transition-colors hover:bg-gray-50 disabled:pointer-events-none disabled:opacity-40",
        tone === "success" ? "text-[#22A447]" : "text-[#F04438]",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

/* ---------- Details page buttons (رفض / قبول) ---------- */

export function PartnershipRequestDecisionButtons({
  requestId,
}: {
  requestId: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const decide = (status: "accepted" | "rejected") => {
    startTransition(async () => {
      const response = await updatePartnershipRequestStatus(requestId, status);

      if (response.success) {
        router.push(buildCompaniesHref({ tab: "requests" }));
      }
    });
  };

  const base =
    "h-10 min-w-24 rounded-lg px-6 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50";

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        disabled={isPending}
        onClick={() => decide("rejected")}
        className={cn(base, "bg-[#FF4D5E]")}
      >
        رفض
      </button>

      <button
        type="button"
        disabled={isPending}
        onClick={() => decide("accepted")}
        className={cn(base, "bg-[#3DB54A]")}
      >
        قبول
      </button>
    </div>
  );
}