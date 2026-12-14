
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
        className="w-full max-w-md rounded-2xl bg-white px-6 py-10 text-center shadow-xl"
      >
        {/* Success Icon */}
        <div className="mx-auto mb-10 flex h-30 w-30 items-center justify-center rounded-full bg-green-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-20 w-20"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
        {/* Success Message */}
        <h2
          id="partnership-success-title"
          className="mb-3 text-xl font-bold text-[#101D3A]"
        >
          تم إرسال طلبك بنجاح
        </h2>

        <p className="mb-8 text-sm leading-7 text-gray-600">
          سيتم مراجعة طلبك والتواصل معك بأقرب وقت
        </p>
        

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="w-25 rounded-lg bg-[#EEA820] px-6 py-3 font-semibold text-white transition hover:opacity-90"
        >
          إغلاق
        </button>
        </div>
      </div>
    </div>
  );
}
