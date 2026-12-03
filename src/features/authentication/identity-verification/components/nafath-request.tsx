"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/shared/components/shadcn-ui/button";

import {
  cancelNafathRequest,
  getNafathRequest,
  simulateNafathDecision,
  type NafathRequest,
} from "../services/nafath.service";

const NAFATH_START_PATH = "/register/nafath";
const AFTER_APPROVAL_PATH = "/register/complete"; // غيّره للصفحة المناسبة
const REDIRECT_DELAY_MS = 500;

const getRemainingSeconds = (expiresAt: number) =>
  Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));

// تم تغيير الاسم عشان ميتعارضش مع الـ type NafathRequest
// (لو الكومبوننت متستورد في صفحة، غيّر الاسم هناك كمان)
export function NafathRequestView() {
  const router = useRouter();

  const [request, setRequest] = useState<NafathRequest | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(60);
  const [isLoading, setIsLoading] = useState(true);

  const status = request?.status;
  const expiresAt = request?.expiresAt;

  // 1) تحميل الطلب أول مرة
  useEffect(() => {
    const currentRequest = getNafathRequest();

    if (!currentRequest) {
      router.replace(NAFATH_START_PATH);
      return;
    }

    setRequest(currentRequest);
    setRemainingSeconds(getRemainingSeconds(currentRequest.expiresAt));
    setIsLoading(false);
  }, [router]);

  // 2) تحديث العداد وحالة الطلب كل ثانية طالما الطلب pending
  useEffect(() => {
    if (status !== "pending") return;

    const intervalId = window.setInterval(() => {
      const updatedRequest = getNafathRequest();

      if (!updatedRequest) return;

      setRequest(updatedRequest);
      setRemainingSeconds(getRemainingSeconds(updatedRequest.expiresAt));

      if (updatedRequest.status !== "pending") {
        window.clearInterval(intervalId);
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [status, expiresAt]);

  // 3) التنقل بعد الموافقة
  useEffect(() => {
    if (status !== "approved") return;

    const timeoutId = window.setTimeout(() => {
      router.replace(AFTER_APPROVAL_PATH);
    }, REDIRECT_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, [status, router]);

  const handleCancel = () => {
    cancelNafathRequest();
    router.replace(NAFATH_START_PATH);
  };

  const handleMockDecision = (decision: "approved" | "rejected") => {
    const success = simulateNafathDecision(decision);

    if (success) {
      setRequest(getNafathRequest());
    }
  };

  const goToStart = () => router.replace(NAFATH_START_PATH);

  if (isLoading || !request) return null;

  if (request.status === "expired") {
    return (
      <div className="space-y-5 text-center">
        <p className="text-base font-medium text-red-500">
          انتهت صلاحية طلب التحقق
        </p>

        <Button
          type="button"
          onClick={goToStart}
          className="h-12 w-full bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
        >
          إعادة المحاولة
        </Button>
      </div>
    );
  }

  if (request.status === "cancelled") {
    return (
      <div className="space-y-5 text-center">
        <p className="text-base font-medium text-slate-600">
          تم إلغاء طلب التحقق
        </p>

        <Button
          type="button"
          onClick={goToStart}
          className="h-12 w-full bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
        >
          العودة
        </Button>
      </div>
    );
  }

  if (request.status === "approved") {
    return (
      <div className="space-y-5 text-center">
        <p className="text-lg font-bold text-green-600" role="status">
          تمت الموافقة على طلب التحقق بنجاح
        </p>
      </div>
    );
  }

  if (request.status === "rejected") {
    return (
      <div className="space-y-5 text-center">
        <p className="text-base font-medium text-red-500">
          تم رفض طلب التحقق
        </p>

        <Button
          type="button"
          onClick={goToStart}
          className="h-12 w-full bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
        >
          إعادة المحاولة
        </Button>
      </div>
    );
  }

  // الحالة الافتراضية: pending
  return (
    <div className="space-y-6 text-center">
      <p className="text-sm leading-6 text-slate-600">
        لتوثيق معلوماتك وإنشاء حساب جديد، فضلاً توجه لتطبيق نفاذ، اضغط على قبول
        ثم اختر رقم الطلب الموضح أدناه.
      </p>

      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-[#FFF3E8]">
        <span className="text-4xl font-bold text-[#E45B32]">
          {request.requestNumber}
        </span>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-slate-500">تنتهي صلاحية الطلب خلال</p>

        <p className="text-lg font-bold text-[#E45B32]" dir="ltr">
          {remainingSeconds} ثانية
        </p>
      </div>

      {/* أزرار المحاكاة: بتظهر في وضع التطوير بس */}
      {process.env.NODE_ENV === "development" && (
        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleMockDecision("approved")}
          >
            محاكاة الموافقة
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => handleMockDecision("rejected")}
          >
            محاكاة الرفض
          </Button>
        </div>
      )}

      <Button
        type="button"
        onClick={handleCancel}
        className="h-12 w-full bg-[#EEA820] text-base text-white hover:bg-[#EEA820]/90"
      >
        إلغاء
      </Button>
    </div>
  );
}