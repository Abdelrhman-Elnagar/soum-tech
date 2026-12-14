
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
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
        dir="rtl"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2
            id="partnership-modal-title"
            className="text-xl font-bold"
          >
            انضم لقائمة شركائنا
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="text-2xl text-gray-500 hover:text-gray-800"
          >
            ×
          </button>
        </div>

        <PartnershipForm
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}
