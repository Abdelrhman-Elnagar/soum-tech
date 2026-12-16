"use client";

import { useEffect, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type DashboardModalShellProps = {
  titleId: string;
  title: string;
  isLoading: boolean;
  onCancel: () => void;
  /** Pass false while a nested modal is open so Escape only closes the top one. */
  closeOnEscape?: boolean;
  /** max width class, e.g. "max-w-md" */
  widthClass?: string;
  children: ReactNode;
};

/** Shared dialog frame for the dashboard modals. */
export function DashboardModalShell({
  titleId,
  title,
  isLoading,
  onCancel,
  closeOnEscape = true,
  widthClass = "max-w-md",
  children,
}: DashboardModalShellProps) {
  useEffect(() => {
    if (!closeOnEscape) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLoading) onCancel();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeOnEscape, isLoading, onCancel]);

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

export const fieldLabelClass = "text-xs font-medium text-[#101D3A]";

export const fieldInputClass =
  "mt-2 h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm text-[#101D3A] outline-none transition-shadow placeholder:text-gray-400 focus:ring-2 focus:ring-[#EEA820]/50";
