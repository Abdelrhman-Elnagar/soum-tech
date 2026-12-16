"use client";

import { useEffect, useState, type ReactNode } from "react";

/* ---------- Shared shell ---------- */

type ModalShellProps = {
  titleId: string;
  isLoading: boolean;
  onCancel: () => void;
  children: ReactNode;
};

function ModalShell({ titleId, isLoading, onCancel, children }: ModalShellProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLoading) onCancel();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isLoading, onCancel]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      dir="rtl"
      onClick={() => !isLoading && onCancel()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

type ModalActionsProps = {
  isLoading: boolean;
  confirmDisabled?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

/** تأكيد first = right side in RTL, same as the Figma. */
function ModalActions({
  isLoading,
  confirmDisabled,
  onConfirm,
  onCancel,
}: ModalActionsProps) {
  return (
    <div className="mt-10 flex items-center gap-5">
      <button
        type="button"
        onClick={onConfirm}
        disabled={isLoading || confirmDisabled}
        className="h-12 flex-[1.8] rounded-lg bg-[#EEA820] text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {isLoading ? "جاري الإرسال..." : "تأكيد"}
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

/* ---------- Approve: needs the transfer receipt ---------- */

type ApproveWithdrawalModalProps = {
  isLoading: boolean;
  onConfirm: (receipt: File) => void;
  onCancel: () => void;
};

/** Mount it only while open (parent renders it conditionally) so the file resets. */
export function ApproveWithdrawalModal({
  isLoading,
  onConfirm,
  onCancel,
}: ApproveWithdrawalModalProps) {
  const [file, setFile] = useState<File | null>(null);

  return (
    <ModalShell
      titleId="approve-withdrawal-title"
      isLoading={isLoading}
      onCancel={onCancel}
    >
      <h2 id="approve-withdrawal-title" className="text-xl font-bold text-[#101D3A]">
        تأكيد الطلب
      </h2>

      <p className="mt-4 text-sm text-gray-500">للتأكيد اضف مرفق التحويل</p>

      <div className="mt-12 text-start">
        <label
          htmlFor="transfer-receipt"
          className="text-xs font-medium text-[#101D3A]"
        >
          مرفق التحويل
        </label>

        <label className="mt-2 flex h-12 cursor-pointer items-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50 focus-within:ring-2 focus-within:ring-[#EEA820]/50">
          <span
            className={`flex-1 truncate px-4 text-xs ${
              file ? "text-gray-800" : "text-gray-400"
            }`}
          >
            {file?.name ?? "ادخل مرفق التحويل"}
          </span>

          <span className="flex h-full items-center bg-[#1F5BE0] px-5 text-xs font-medium text-white">
            تحميل الملف
          </span>

          <input
            id="transfer-receipt"
            type="file"
            accept="image/*,.pdf"
            className="sr-only"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          />
        </label>
      </div>

      <ModalActions
        isLoading={isLoading}
        confirmDisabled={!file}
        onConfirm={() => file && onConfirm(file)}
        onCancel={onCancel}
      />
    </ModalShell>
  );
}

/* ---------- Reject ---------- */

type RejectWithdrawalModalProps = {
  isLoading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function RejectWithdrawalModal({
  isLoading,
  onConfirm,
  onCancel,
}: RejectWithdrawalModalProps) {
  return (
    <ModalShell
      titleId="reject-withdrawal-title"
      isLoading={isLoading}
      onCancel={onCancel}
    >
      <h2
        id="reject-withdrawal-title"
        className="text-lg font-medium text-[#101D3A]"
      >
        لتأكيد رفض الطلب
      </h2>

      <p className="mt-12 text-2xl font-bold leading-snug text-brand-navy sm:text-[28px]">
        قم بتأكيد رفض طلب التحويل
      </p>

      <ModalActions
        isLoading={isLoading}
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    </ModalShell>
  );
}