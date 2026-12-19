"use client";

import { useState } from "react";
import { Copy, Home } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  DashboardModal,
  DashboardModalActions,
} from "../../../shared/components/dashboard-modal";
import {
  FilePickerField,
  RadioGroupField,
  SelectField,
} from "../../../shared/components/form-fields";

import type { AddAuctionMode, YesNo } from "../types/my-auctions.types";

type AddAuctionModalProps = {
  auctionNames: string[];
  isLoading: boolean;
  onSingle: (selection: { auctionName: string; followsInfath: boolean }) => void;
  onMultiple: (input: { auctionName: string; followsInfath: boolean; file: File }) => void;
  onCancel: () => void;
};

// First item sits on the right in RTL, same as the Figma.
const modes: Array<{ key: AddAuctionMode; label: string; icon: typeof Home }> = [
  { key: "single", label: "عقار واحد", icon: Home },
  { key: "multiple", label: "عقارات متعددة", icon: Copy },
];

const yesNoOptions = [
  { value: "yes", label: "نعم" },
  { value: "no", label: "لا" },
] as const;

export function AddAuctionModal({
  auctionNames,
  isLoading,
  onSingle,
  onMultiple,
  onCancel,
}: AddAuctionModalProps) {
  const [mode, setMode] = useState<AddAuctionMode>("single");
  const [auctionName, setAuctionName] = useState("");
  const [followsInfath, setFollowsInfath] = useState<YesNo>("yes");
  const [file, setFile] = useState<File | null>(null);
  const [showErrors, setShowErrors] = useState(false);

  const nameError = showErrors && !auctionName ? "اختر اسم المزاد" : undefined;
  const fileError = showErrors && mode === "multiple" && !file ? "هذا الحقل مطلوب" : undefined;

  const handleNext = () => {
    if (!auctionName || (mode === "multiple" && !file)) {
      setShowErrors(true);
      return;
    }

    const selection = { auctionName, followsInfath: followsInfath === "yes" };

    if (mode === "multiple" && file) onMultiple({ ...selection, file });
    else onSingle(selection);
  };

  return (
    <DashboardModal
      titleId="add-auction-title"
      title="إضافة مزاد"
      isLoading={isLoading}
      onCancel={onCancel}
      widthClass="max-w-md"
    >
      <div role="tablist" aria-label="نوع الإضافة" className="mt-8 flex border-b border-gray-200">
        {modes.map(({ key, label, icon: Icon }) => {
          const isActive = key === mode;

          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setMode(key);
                setShowErrors(false);
              }}
              className={cn(
                "-mb-px flex flex-1 items-center justify-center gap-2 border-b-2 pb-3 text-xs transition-colors",
                isActive
                  ? "border-[#E5482D] font-medium text-[#E5482D]"
                  : "border-transparent text-gray-500 hover:text-[#101D3A]",
              )}
            >
              <Icon size={20} />
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 space-y-6">
        <SelectField
          id="add-auction-name"
          label="طرح الاسم"
          placeholder="اختر اسم"
          options={auctionNames}
          value={auctionName}
          onChange={setAuctionName}
          error={nameError}
        />

        <RadioGroupField
          name="followsInfath"
          legend={<span className="text-brand-navy">هل العقار تابع لمركز الإسناد والتصفية إنفاذ</span>}
          options={yesNoOptions}
          value={followsInfath}
          onChange={setFollowsInfath}
        />

        {mode === "multiple" && (
          <FilePickerField
            id="add-auction-file"
            label="ملف العقارات (Excel)"
            accept=".xlsx,.xls,.csv"
            required
            fileName={file?.name ?? null}
            onChange={setFile}
            error={fileError}
          />
        )}
      </div>

      <DashboardModalActions
        confirmLabel="التالي"
        loadingLabel="جاري الرفع..."
        isLoading={isLoading}
        onConfirm={handleNext}
        onCancel={onCancel}
        className="mt-24"
      />
    </DashboardModal>
  );
}
