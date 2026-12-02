
import type { IdentityVerificationFormValues } from "../schemas/identity-verification.schema";

export type NafathIdentityProfile = {
  firstName: string;
  secondName: string;
  grandfatherName: string;
  familyName: string;
  identityNumber: string;
  dateOfBirth: string;
};

export type NafathRequest = {
  requestNumber: string;
  expiresAt: number;
  status: "pending" | "approved" | "rejected" | "expired" | "cancelled";
  identityNumber: string;
  profile: NafathIdentityProfile | null;
};

type NafathRequestResult = {
  success: boolean;
  message: string;
  request?: NafathRequest;
};

const NAFATH_REQUEST_KEY = "nafath-request";
const REQUEST_EXPIRY_SECONDS = 60;

// بيانات تجريبية لمحاكاة استجابة مزوّد الهوية أثناء التطوير فقط.
const MOCK_IDENTITY_PROFILE = {
  firstName: "محمد",
  secondName: "أحمد",
  grandfatherName: "علي",
  familyName: "التجريبي",
  dateOfBirth: "1995-01-15",
};

export async function createNafathRequest(
  values: IdentityVerificationFormValues,
): Promise<NafathRequestResult> {
  const identityNumber = values.identityNumber.trim();

  const request: NafathRequest = {
    requestNumber: String(Math.floor(1000 + Math.random() * 9000)),
    expiresAt: Date.now() + REQUEST_EXPIRY_SECONDS * 1000,
    status: "pending",
    identityNumber,
    profile: null,
  };

  sessionStorage.setItem(NAFATH_REQUEST_KEY, JSON.stringify(request));

  return {
    success: true,
    message: "تم إرسال طلب التحقق بنجاح",
    request,
  };
}

export function getNafathRequest(): NafathRequest | null {
  const storedRequest = sessionStorage.getItem(NAFATH_REQUEST_KEY);

  if (!storedRequest) return null;

  const request = JSON.parse(storedRequest) as NafathRequest;

  if (Date.now() >= request.expiresAt && request.status === "pending") {
    const expiredRequest: NafathRequest = {
      ...request,
      status: "expired",
    };

    sessionStorage.setItem(
      NAFATH_REQUEST_KEY,
      JSON.stringify(expiredRequest),
    );

    return expiredRequest;
  }

  return request;
}

export function getNafathIdentityProfile(): NafathIdentityProfile | null {
  const request = getNafathRequest();

  if (!request || request.status !== "approved") {
    return null;
  }

  return request.profile;
}

export function cancelNafathRequest(): void {
  const request = getNafathRequest();

  if (!request || request.status !== "pending") return;

  sessionStorage.setItem(
    NAFATH_REQUEST_KEY,
    JSON.stringify({
      ...request,
      status: "cancelled",
    }),
  );
}

export function simulateNafathDecision(
  status: "approved" | "rejected",
): boolean {
  const currentRequest = getNafathRequest();

  if (!currentRequest || currentRequest.status !== "pending") {
    return false;
  }

  const updatedRequest: NafathRequest = {
    ...currentRequest,
    status,
    profile:
      status === "approved"
        ? {
            ...MOCK_IDENTITY_PROFILE,
            identityNumber: currentRequest.identityNumber,
          }
        : null,
  };

  sessionStorage.setItem(
    NAFATH_REQUEST_KEY,
    JSON.stringify(updatedRequest),
  );

  return true;
}
