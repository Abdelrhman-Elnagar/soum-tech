
import type { PartnershipFormValues } from "../types/partnership.types";

type PartnershipResponse = {
  success: boolean;
  message: string;
};

export async function submitPartnershipRequest(
  values: PartnershipFormValues,
): Promise<PartnershipResponse> {
  // Mock API response - سيتم استبداله بالـ Backend API لاحقًا.

  console.log("Partnership Request:", values);

  return {
    success: true,
    message: "تم إرسال طلب الشراكة بنجاح",
  };
}
