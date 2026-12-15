type PartnershipSuccessModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function PartnershipSuccessModal({
  isOpen,
  onClose,
}: PartnershipSuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      dir="rtl"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="partnership-success-title"
        className="flex w-full max-w-md flex-col items-center rounded-2xl bg-white px-6 py-8 text-center shadow-xl"
      >
        {/* Success Icon */}
        <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-[#34B84A]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-11"
            aria-hidden="true"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </div>

        {/* Success Message */}
        <h2
          id="partnership-success-title"
          className="mb-2 text-lg font-bold text-[#101D3A]"
        >
          تم إرسال طلبك بنجاح
        </h2>

        <p className="mb-7 text-sm leading-6 text-gray-500">
          سيتم مراجعة طلبك والتواصل معك بأقرب وقت
        </p>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="h-10 w-full max-w-[9.5rem] rounded-lg bg-[#EEA820] px-6 text-sm font-semibold text-white transition hover:opacity-90"
        >
          إغلاق
        </button>
      </div>
    </div>
  );
}