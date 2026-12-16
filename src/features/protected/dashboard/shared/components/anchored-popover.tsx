"use client";

import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

type AnchoredPopoverProps = {
  anchorRef: RefObject<HTMLElement | null>;
  open: boolean;
  onClose: () => void;
  /** Which edge of the trigger the popover lines up with (physical, not RTL-relative). */
  align?: "left" | "right";
  label: string;
  className?: string;
  children: ReactNode;
};

type Position = { top: number; left?: number; right?: number };

/**
 * Renders in a portal with fixed positioning so it is never clipped by the
 * table's `overflow-x-auto` wrapper.
 */
export function AnchoredPopover({
  anchorRef,
  open,
  onClose,
  align = "right",
  label,
  className,
  children,
}: AnchoredPopoverProps) {
  const [position, setPosition] = useState<Position | null>(null);

  useEffect(() => {
    if (!open) return;

    const update = () => {
      const rect = anchorRef.current?.getBoundingClientRect();
      if (!rect) return;

      const top = rect.bottom + 8;

      setPosition(
        align === "right"
          ? { top, right: document.documentElement.clientWidth - rect.right }
          : { top, left: Math.max(8, rect.left - 8) },
      );
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, align, anchorRef]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open || !position) return null;

  return createPortal(
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} aria-hidden="true" />

      <div
        role="dialog"
        aria-label={label}
        dir="rtl"
        style={position}
        className={cn(
          "fixed z-50 rounded-xl bg-white shadow-[0_8px_30px_rgba(16,29,58,0.16)]",
          className,
        )}
      >
        {children}
      </div>
    </>,
    document.body,
  );
}