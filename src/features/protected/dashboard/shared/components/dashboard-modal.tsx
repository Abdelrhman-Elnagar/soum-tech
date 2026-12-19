"use client";

import { useEffect, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type DashboardModalProps = {
  titleId: string;
  title: string;
  isLoading: boolean;
  onCancel: () => void;
  /** max width class, e.g. "max-w-md" */
  widthClass?: string;
  children: ReactNode;
};

/** Shared dialog frame (backdrop, Escape to close, title) for dashboard modals. */
export function DashboardModal({
  titleId,
  title,
  isLoading,
  onCancel,
  widthClass = "max-w-md",
  children,
}: DashboardModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLoading) onCancel();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isLoading, onCancel]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-4"
      dir="rtl"
      onClick={() => !isLoading && onCancel()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "my-auto w-full rounded-2xl bg-white p-8 shadow-xl sm:p-10",
          widthClass,
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <h2
          id={titleId}
          className="text-center text-xl font-bold text-[#101D3A]"
        >
          {title}
        </h2>

        {children}
      </div>
    </div>
  );
}

type DashboardModalActionsProps = {
  confirmLabel: string;
  loadingLabel: string;
  isLoading: boolean;
  confirmDisabled?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  className?: string;
};

/** Confirm first = right side in RTL, same as the Figma. */
export function DashboardModalActions({
  confirmLabel,
  loadingLabel,
  isLoading,
  confirmDisabled,
  onConfirm,
  onCancel,
  className,
}: DashboardModalActionsProps) {
  return (
    <div className={cn("mt-8 flex items-center gap-5", className)}>
      <button
        type="button"
        onClick={onConfirm}
        disabled={isLoading || confirmDisabled}
        className="h-12 flex-[1.8] rounded-lg bg-[#EEA820] text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {isLoading ? loadingLabel : confirmLabel}
      </button>

      <button
        type="button"
        onClick={onCancel}
        disabled={isLoading}
        className="h-12 flex-1 rounded-lg border border-gray-300 bg-white text-sm text-gray-500 transition-colors hover:bg-gray-50 disabled:opacity-60"
      >
        إلغاء
      </button>
    </div>
  );
}
