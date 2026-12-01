
import type { IdentityVerificationFormValues } from "../schemas/identity-verification.schema";

export type NafathRequest = {
  requestNumber: string;
  expiresAt: number;
  status: "pending" | "approved" | "rejected" | "expired" | "cancelled";
};

type NafathRequestResult = {
  success: boolean;
  message: string;
  request?: NafathRequest;
};

const NAFATH_REQUEST_KEY = "nafath-request";
const REQUEST_EXPIRY_SECONDS = 60;

export async function createNafathRequest(
  values: IdentityVerificationFormValues,
): Promise<NafathRequestResult> {
  const identityNumber = values.identityNumber.trim();

  // Mock request number for local development.
  const requestNumber = String(Math.floor(1000 + Math.random() * 9000));

  const request: NafathRequest = {
    requestNumber,
    expiresAt: Date.now() + REQUEST_EXPIRY_SECONDS * 1000,
    status: "pending",
  };

  sessionStorage.setItem(
    NAFATH_REQUEST_KEY,
    JSON.stringify({
      ...request,
      identityNumber,
    }),
  );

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
    request.status = "expired";

    sessionStorage.setItem(
      NAFATH_REQUEST_KEY,
      JSON.stringify(request),
    );
  }

  return request;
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

  const storedRequest = sessionStorage.getItem(NAFATH_REQUEST_KEY);

  if (!storedRequest) return false;

  const requestData = JSON.parse(storedRequest);

  sessionStorage.setItem(
    NAFATH_REQUEST_KEY,
    JSON.stringify({
      ...requestData,
      status,
    }),
  );

  return true;
}
