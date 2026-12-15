"use client";

import { PartnershipForm } from "./partnership-form";
import type { PartnershipFormValues } from "../types/partnership.types";

type PartnershipModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: PartnershipFormValues) => void;
};

export function PartnershipModal({
  isOpen,
  onClose,
  onSubmit,
}: PartnershipModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="partnership-modal-title"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
        dir="rtl"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2
            id="partnership-modal-title"
            className="text-lg font-bold text-[#101D3A]"
          >
            انضم لقائمة شركائنا
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex size-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition hover:bg-gray-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <PartnershipForm onSubmit={onSubmit} onCancel={onClose} />
      </div>
    </div>
  );
}