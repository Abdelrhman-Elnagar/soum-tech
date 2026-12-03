"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/shared/components/shadcn-ui/button";
import { Input } from "@/shared/components/shadcn-ui/input";

export type OtpActionResult = { success: boolean; message?: string; resendAvailableAt?: number };

type OtpFormProps = {
  onVerify: (otp: string) => Promise<OtpActionResult | void> | OtpActionResult | void;
  onResend?: () => Promise<OtpActionResult | void> | OtpActionResult | void;
  resendAvailableAt?: number;
  deliveryMethod?: "email" | "phone";
  maskedDestination?: string;
  footer?: ReactNode;
  submitLabel?: string;
  submittingLabel?: string;
};

export function OtpForm({ onVerify, onResend, resendAvailableAt, deliveryMethod, maskedDestination, footer, submitLabel = "استمرار", submittingLabel = "جارٍ التحقق..." }: OtpFormProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [otp, setOtp] = useState("");
  const [feedback, setFeedback] = useState<OtpActionResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [availableAt, setAvailableAt] = useState(resendAvailableAt ?? 0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  useEffect(() => setAvailableAt(resendAvailableAt ?? 0), [resendAvailableAt]);
  useEffect(() => {
    const update = () => setRemainingSeconds(Math.max(0, Math.ceil((availableAt - Date.now()) / 1000)));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [availableAt]);

  const updateOtp = (value: string) => { setOtp(value.replace(/\D/g, "").slice(0, 4)); setFeedback(null); };
  const handleSegmentChange = (index: number, value: string) => {
    const digits = otp.padEnd(4, " ").split("");
    digits[index] = value.replace(/\D/g, "").slice(-1) || " ";
    updateOtp(digits.join("").replaceAll(" ", ""));
    if (value && index < 3) inputRefs.current[index + 1]?.focus();
  };
  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (digits) { updateOtp(digits); inputRefs.current[Math.min(digits.length, 3)]?.focus(); }
  };
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\d{4}$/.test(otp)) { setFeedback({ success: false, message: "رمز التحقق يجب أن يتكون من 4 أرقام" }); return; }
    setFeedback(null); setIsSubmitting(true);
    try { const result = await onVerify(otp); if (result?.message) setFeedback(result); } finally { setIsSubmitting(false); }
  };
  const handleResend = async () => {
    if (!onResend) return;
    setFeedback(null); setIsResending(true);
    try {
      const result = await onResend();
      if (result?.resendAvailableAt) setAvailableAt(result.resendAvailableAt);
      if (result?.success) {
        updateOtp("");
        setFeedback({ success: true, message: "تم إرسال رمز تحقق جديد" });
      }
      if (result?.message) setFeedback(result);
      inputRefs.current[0]?.focus();
    } finally { setIsResending(false); }
  };

  return <form onSubmit={handleSubmit} noValidate className="space-y-6">
    {deliveryMethod && <div className="space-y-2 text-center"><p className="text-sm text-slate-600">{deliveryMethod === "email" ? "ادخل الكود المرسل على البريد الإلكتروني" : "ادخل الكود المرسل على رقم الجوال"}</p>{maskedDestination && <p dir="ltr" className="font-semibold text-slate-800">{maskedDestination}</p>}</div>}
    <div dir="ltr" className="flex justify-center gap-4">
      {Array.from({ length: 4 }, (_, index) => <Input key={index} ref={(element) => { inputRefs.current[index] = element; }} type="text" inputMode="numeric" autoComplete={index === 0 ? "one-time-code" : "off"} maxLength={1} value={otp[index] ?? ""} onChange={(event) => handleSegmentChange(index, event.target.value)} onKeyDown={(event) => { if ((event.key === "Backspace" || event.key === "ArrowLeft") && index > 0) inputRefs.current[index - 1]?.focus(); if (event.key === "ArrowRight" && index < 3) inputRefs.current[index + 1]?.focus(); }} onPaste={handlePaste} className="h-12 w-15 text-center text-xl font-semibold" aria-label={`رقم التحقق ${index + 1}`} />)}
    </div>
    {onResend && <div className="text-center text-sm">{remainingSeconds > 0 ? <p className="text-slate-500">يمكنك إعادة إرسال الكود بعد <span className="font-semibold text-[#EEA820]" dir="ltr">{`${Math.floor(remainingSeconds / 60).toString().padStart(2, "0")}:${(remainingSeconds % 60).toString().padStart(2, "0")}`}</span></p> : <button type="button" onClick={handleResend} disabled={isResending} className="font-semibold text-[#1E66F2] disabled:opacity-50">{isResending ? "جاري إعادة الإرسال..." : "إعادة إرسال الكود"}</button>}</div>}
    {feedback?.message && <p role={feedback.success ? "status" : "alert"} className={`text-center text-sm ${feedback.success ? "text-green-600" : "text-red-600"}`}>{feedback.message}</p>}
    <div className={footer ? "flex gap-3" : undefined}><Button type="submit" disabled={isSubmitting || otp.length !== 4} className="h-12 flex-1 bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90">{isSubmitting ? submittingLabel : submitLabel}</Button>{footer}</div>
  </form>;
}
