"use client";

import { useState } from "react";
import { Landmark, Wallet } from "lucide-react";

import { formatUserAmount, getUserDisplayName } from "../utils/user-format";

import {
  UserModalActions,
  UserModalShell,
  fieldInputClass,
  fieldLabelClass,
} from "./user-modal-shell";

import type { User, WithdrawBalanceInput } from "../types/users.types";

type WithdrawBalanceModalProps = {
  user: User;
  isLoading: boolean;
  onConfirm: (input: Omit<WithdrawBalanceInput, "userId">) => void;
  onCancel: () => void;
};

/** Mount it only while open, keyed by user id, so the form resets. */
export function WithdrawBalanceModal({
  user,
  isLoading,
  onConfirm,
  onCancel,
}: WithdrawBalanceModalProps) {
  const [amount, setAmount] = useState("");
  const [bankName, setBankName] = useState("");
  const [beneficiaryName, setBeneficiaryName] = useState(
    getUserDisplayName(user),
  );
  const [iban, setIban] = useState(user.iban);
  const [file, setFile] = useState<File | null>(null);

  const amountNumber = Number(amount);
  const exceedsBalance = amountNumber > user.balance;
  const isValid =
    amountNumber > 0 &&
    !exceedsBalance &&
    bankName.trim() !== "" &&
    beneficiaryName.trim() !== "" &&
    iban.trim() !== "" &&
    file !== null;

  return (
    <UserModalShell
      titleId="withdraw-balance-title"
      title="سحب رصيد"
      isLoading={isLoading}
      onCancel={onCancel}
      widthClass="max-w-3xl"
    >
      {/* Summary card: user / total balance / pending - first on the right */}
      <dl className="mt-8 grid gap-4 rounded-xl p-5 shadow-[0_2px_12px_rgba(16,29,58,0.08)] ring-1 ring-gray-100 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-x-reverse sm:divide-gray-100">
        <div className="sm:pe-5">
          <dt className="text-sm font-medium text-[#101D3A]">تفاصيل المستخدم</dt>
          <span className="mt-1.5 block h-0.5 w-12 rounded bg-brand-navy" />
          <dd className="mt-6 text-sm font-bold text-[#101D3A]">
            {getUserDisplayName(user)}
          </dd>
          <dd className="mt-1.5 flex items-center gap-1.5 text-[11px] text-gray-500">
            <Landmark size={14} className="shrink-0 text-brand-navy" />
            رقم الايبان :{" "}
            <span dir="ltr" className="truncate">
              {user.iban}
            </span>
          </dd>
        </div>

        <SummaryAmount
          label="اجمالي الرصيد"
          accentClass="bg-[#E5482D]"
          amount={user.balance}
        />
        <SummaryAmount
          label="المبالغ المعلقة"
          accentClass="bg-[#EEA820]"
          amount={user.pendingAmount}
        />
      </dl>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="withdraw-amount" className={fieldLabelClass}>
            المبلغ المراد سحبه
          </label>
          <input
            id="withdraw-amount"
            type="number"
            inputMode="decimal"
            min={0}
            max={user.balance}
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="ادخل مبلغ الشحن"
            aria-invalid={exceedsBalance}
            className={fieldInputClass}
          />
          {exceedsBalance && (
            <p className="mt-1.5 text-xs text-[#E5372E]">
              المبلغ أكبر من الرصيد المتاح ({formatUserAmount(user.balance)} ر.س)
            </p>
          )}
        </div>

        <TextField
          id="withdraw-bank"
          label="اسم البنك"
          placeholder="ادخل اسم البنك"
          value={bankName}
          onChange={setBankName}
        />
        <TextField
          id="withdraw-beneficiary"
          label="اسم المستفيد"
          placeholder="ادخل اسم المستفيد"
          value={beneficiaryName}
          onChange={setBeneficiaryName}
        />
        <TextField
          id="withdraw-iban"
          label="رقم الايبان"
          placeholder="ادخل رقم الايبان"
          value={iban}
          onChange={setIban}
          ltr
        />

        <div>
          <label htmlFor="withdraw-iban-file" className={fieldLabelClass}>
            ملف الايبان ( شهادة الايبان )
          </label>

          <label className="mt-2 flex h-12 cursor-pointer items-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50 focus-within:ring-2 focus-within:ring-[#EEA820]/50">
            <span
              className={`flex-1 truncate px-4 text-sm ${
                file ? "text-gray-800" : "text-gray-400"
              }`}
            >
              {file?.name ?? "ادخل ملف الايبان"}
            </span>

            <span className="flex h-full items-center bg-[#1F5BE0] px-6 text-xs font-medium text-white">
              تحميل الملف
            </span>

            <input
              id="withdraw-iban-file"
              type="file"
              accept="image/*,.pdf"
              className="sr-only"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </label>
        </div>
      </div>

      <UserModalActions
        confirmLabel="تأكيد السحب"
        loadingLabel="جاري السحب..."
        isLoading={isLoading}
        confirmDisabled={!isValid}
        onConfirm={() =>
          file &&
          onConfirm({
            amount: amountNumber,
            bankName: bankName.trim(),
            beneficiaryName: beneficiaryName.trim(),
            iban: iban.trim(),
            ibanFile: file,
          })
        }
        onCancel={onCancel}
        className="justify-center [&>button]:max-w-56"
      />
    </UserModalShell>
  );
}

function SummaryAmount({
  label,
  accentClass,
  amount,
}: {
  label: string;
  accentClass: string;
  amount: number;
}) {
  return (
    <div className="sm:px-5">
      <dt className="text-sm font-medium text-[#101D3A]">{label}</dt>
      <span className={`mt-1.5 block h-0.5 w-12 rounded ${accentClass}`} />
      <dd className="mt-3 flex items-center gap-2 text-[#101D3A]">
        <Wallet size={22} className="shrink-0 text-brand-navy" />
      </dd>
      <dd className="mt-1 flex items-baseline gap-1.5">
        <span className="text-xs text-gray-500">ريال سعودي/</span>
        <span dir="ltr" className="text-xl font-bold text-[#101D3A]">
          {formatUserAmount(amount)}
        </span>
      </dd>
    </div>
  );
}

function TextField({
  id,
  label,
  placeholder,
  value,
  onChange,
  ltr,
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  ltr?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className={fieldLabelClass}>
        {label}
      </label>
      <input
        id={id}
        value={value}
        dir={ltr ? "ltr" : "auto"}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`${fieldInputClass} ${ltr ? "text-end" : ""}`}
      />
    </div>
  );
}