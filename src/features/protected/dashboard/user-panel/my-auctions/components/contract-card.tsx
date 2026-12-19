"use client";

import { useState } from "react";
import { ChevronDown, FileText, Trash2 } from "lucide-react";

import { cn } from "@/lib/utils";

import { SelectField, TextField } from "../../../shared/components/form-fields";
import { contractStatusOptions, contractTypeOptions } from "../utils/my-auctions-form";

import type { ContractValues } from "../types/my-auctions.types";

type ContractCardProps = {
  contract: ContractValues;
  errors: Partial<Record<keyof ContractValues, string>>;
  /** only shown when there is more than one contract */
  onRemove?: () => void;
  onChange: <K extends keyof ContractValues>(key: K, value: ContractValues[K]) => void;
};

const grid = "grid gap-x-6 gap-y-5 sm:grid-cols-3";

/** One collapsible "تفاصيل العقد" box. */
export function ContractCard({ contract, errors, onRemove, onChange }: ContractCardProps) {
  const [open, setOpen] = useState(true);
  const id = (key: string) => `contract-${contract.id}-${key}`;

  return (
    <div className="rounded-lg border border-gray-200">
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <h3 className="flex items-center gap-3 text-sm font-bold text-[#101D3A]">
          <FileText size={26} className="text-[#EEA820]" aria-hidden="true" />
          تفاصيل العقد
        </h3>

        <div className="flex items-center gap-2">
          {onRemove && (
            <button
              type="button"
              aria-label="حذف العقد"
              onClick={onRemove}
              className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#E5372E]"
            >
              <Trash2 size={18} />
            </button>
          )}

          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "طي التفاصيل" : "عرض التفاصيل"}
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100"
          >
            <ChevronDown size={18} className={cn("transition-transform", open && "rotate-180")} />
          </button>
        </div>
      </div>

      {open && (
        <div className={`${grid} border-t border-gray-200 p-5`}>
          <SelectField
            id={id("type")}
            label="نوع العقد"
            placeholder="اختر نوع العقد"
            options={contractTypeOptions}
            value={contract.contractType}
            onChange={(value) => onChange("contractType", value)}
            error={errors.contractType}
          />

          <TextField
            id={id("unit")}
            label="رقم الوحدة"
            placeholder="ادخل رقم الوحدة"
            value={contract.unitNumber}
            onChange={(value) => onChange("unitNumber", value)}
            error={errors.unitNumber}
          />

          <SelectField
            id={id("status")}
            label="حالة العقد"
            placeholder="اختر حالة العقد"
            options={contractStatusOptions}
            value={contract.contractStatus}
            onChange={(value) => onChange("contractStatus", value)}
            error={errors.contractStatus}
          />

          <TextField
            id={id("start")}
            label="تاريخ بداية العقد"
            type="date"
            value={contract.startDate}
            onChange={(value) => onChange("startDate", value)}
            error={errors.startDate}
          />

          <TextField
            id={id("end")}
            label="تاريخ نهاية العقد"
            type="date"
            value={contract.endDate}
            onChange={(value) => onChange("endDate", value)}
            error={errors.endDate}
          />

          <TextField
            id={id("annual-rent")}
            label="اجمالي قيمة الايجار السنوي"
            type="number"
            placeholder="ادخل اجمالي قيمة الايجار السنوي"
            value={contract.annualRent}
            onChange={(value) => onChange("annualRent", value)}
            error={errors.annualRent}
          />

          <TextField
            id={id("duration")}
            label="مدة العقد"
            placeholder="ادخل مدة العقد"
            value={contract.duration}
            onChange={(value) => onChange("duration", value)}
            error={errors.duration}
          />

          <TextField
            id={id("paid-period")}
            label="المدة الإيجارية المسددة للمالك الحالي"
            placeholder="ادخل المدة المسددة للمالك الحالي"
            value={contract.paidRentPeriod}
            onChange={(value) => onChange("paidRentPeriod", value)}
            error={errors.paidRentPeriod}
          />

          <TextField
            id={id("next-due")}
            label="الاستحقاق القادم لمبلغ الايجار"
            type="number"
            placeholder="ادخل الاستحقاق القادم لمبلغ الايجار"
            value={contract.nextDue}
            onChange={(value) => onChange("nextDue", value)}
            error={errors.nextDue}
          />
        </div>
      )}
    </div>
  );
}
