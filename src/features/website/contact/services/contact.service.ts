import type { ContactFormValues } from "../types/contact.types";

export async function submitContactForm(
  values: ContactFormValues,
): Promise<void> {
  // TODO: اربطه بالـ API الحقيقي
  void values;

  await new Promise((resolve) => setTimeout(resolve, 800));
}