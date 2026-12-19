"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";
import { CircleCheck, CircleMinus, CirclePlus } from "lucide-react";

import { UserModalActions, UserModalShell, fieldInputClass, fieldLabelClass } from "../../../../../../features/protected/dashboard/admin-panel/users/components/user-modal-shell";
import { createTopUpBill, requestWithdrawal } from "../services/wallet.service";
import type { Bill } from "../types/wallet.types";
import { BillModal } from "./bill-modal";

type Step = "topup" | "withdraw" | "success" | Bill | null;

const button = "flex h-12 items-center gap-2 rounded-lg bg-[#EEA820] px-6 text-sm font-semibold text-white hover:opacity-90";

export function WalletActions({ available }: { available: number }) {
  const [step, setStep] = useState<Step>(null);
  const close = () => setStep(null);

  return (
    <>
      <div className="my-8 flex flex-wrap gap-4">
        <button type="button" className={button} onClick={() => setStep("topup")}><CirclePlus size={18} />إضافة رصيد</button>
        <button type="button" className={button} onClick={() => setStep("withdraw")}><CircleMinus size={18} />سحب رصيد</button>
      </div>

      {step === "topup" && <TopUpModal available={available} onDone={setStep} onClose={close} />}
      {step === "withdraw" && <WithdrawModal available={available} onDone={() => setStep("success")} onClose={close} />}
      {step && typeof step === "object" && <BillModal bill={step} onClose={close} />}
      {step === "success" && (
        <UserModalShell titleId="success-title" title="تم إضافة طلب السحب بنجاح" isLoading={false} onCancel={close}>
          <CircleCheck size={96} className="mx-auto mt-6 text-[#56B83B]" />
          <p className="mt-6 text-center text-sm leading-7 text-gray-600">
            سوف تتم معالجة طلب السحب خلال فترة تتراوح بين <strong>يومين إلى ثلاثة أيام عمل</strong>، وفي حال تحتاج مساعدة يمكنك التوجه لصفحة{" "}
            <Link href="/contact" className="text-brand-navy underline">تواصل معنا</Link> لنقوم بخدمتك.
          </p>
          <button type="button" onClick={close} className={`${button} mx-auto mt-6 px-16`}>إغلاق</button>
        </UserModalShell>
      )}
    </>
  );
}

function Field({ label, ...props }: ComponentProps<"input"> & { label: string }) {
  return (
    <label className={`mt-5 block ${fieldLabelClass}`}>
      {label}
      <input required {...props} className={fieldInputClass} />
    </label>
  );
}

function TopUpModal({ available, onDone, onClose }: { available: number; onDone: (bill: Bill) => void; onClose: () => void }) {
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    setBusy(true);
    try {
      onDone(await createTopUpBill(Number(amount)));
    } finally {
      setBusy(false);
    }
  };

  return (
    <UserModalShell titleId="topup-title" title="شحن المحفظة" isLoading={busy} onCancel={onClose}>
      <p className="mt-6 text-center text-3xl font-bold text-brand-navy">{available.toLocaleString("en-US")} ر.س</p>
      <p className="mt-2 text-center text-sm text-gray-500">إجمالي الرصيد المتاح</p>
      <Field label="مبلغ الشحن" type="number" min="1" placeholder="ادخل مبلغ الشحن" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <UserModalActions confirmLabel="إصدار فاتورة سداد" loadingLabel="جاري الإصدار..." isLoading={busy}
        confirmDisabled={!(Number(amount) > 0)} onConfirm={confirm} onCancel={onClose} />
    </UserModalShell>
  );
}

function WithdrawModal({ available, onDone, onClose }: { available: number; onDone: () => void; onClose: () => void }) {
  const [values, setValues] = useState({ amount: "", bankName: "", beneficiaryName: "", iban: "" });
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const amount = Number(values.amount);
  const ibanValid = /^SA\d{22}$/.test(values.iban);
  const valid = amount > 0 && amount <= available && !!values.bankName.trim() && !!values.beneficiaryName.trim() && ibanValid && !!file;
  const bind = (key: keyof typeof values) => ({
    value: values[key],
    onChange: (e: { target: { value: string } }) => setValues((prev) => ({ ...prev, [key]: e.target.value })),
  });

  const confirm = async () => {
    if (!file) return;
    setBusy(true);
    try {
      if ((await requestWithdrawal({ ...values, amount, certificate: file })).success) onDone();
    } finally {
      setBusy(false);
    }
  };

  return (
    <UserModalShell titleId="withdraw-title" title="سحب رصيد" isLoading={busy} onCancel={onClose}>
      <Field label="المبلغ المراد سحبه" type="number" min="1" max={available} placeholder="ادخل مبلغ السحب" {...bind("amount")} />
      {amount > available && <p className="mt-1 text-xs text-red-600">المبلغ أكبر من الرصيد المتاح</p>}
      <Field label="اسم البنك" placeholder="ادخل اسم البنك" {...bind("bankName")} />
      <Field label="اسم المستفيد" placeholder="ادخل اسم المستفيد" {...bind("beneficiaryName")} />
      <Field label="رقم الايبان" placeholder="ادخل رقم الايبان" dir="ltr" {...bind("iban")} />
      {values.iban && !ibanValid && <p className="mt-1 text-xs text-red-600">الايبان يبدأ بـ SA وبعده 22 رقم</p>}
      <Field label="ملف الايبان (شهادة الايبان)" type="file" accept="image/*,.pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      <UserModalActions confirmLabel="تأكيد السحب" loadingLabel="جاري الإرسال..." isLoading={busy}
        confirmDisabled={!valid} onConfirm={confirm} onCancel={onClose} />
    </UserModalShell>
  );
}
