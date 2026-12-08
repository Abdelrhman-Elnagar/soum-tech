import {
  CircleHelp,
  CircleUser,
  Gavel,
  Headset,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import type { FaqCategoryId, FaqItem } from "../types/faq.types";

export const faqCategories: {
  id: FaqCategoryId;
  label: string;
  icon: LucideIcon;
}[] = [
  { id: "general", label: "أسئلة عامة", icon: CircleHelp },
  { id: "account", label: "إنشاء حساب وتسجيل الدخول", icon: CircleUser },
  { id: "wallet", label: "المحفظة المالية والدفع", icon: Wallet },
  { id: "auctions", label: "المزادات", icon: Gavel },
  { id: "support", label: "الدعم والمساعدة", icon: Headset },
];

const placeholderQuestion = "مثال للسؤال الذي سوف يظهر في هذه المساحة؟";
const placeholderAnswer =
  "إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك مولد النص العربي زيادة عدد الفقرات كما تريد، النص لن يبدو مقسما ولا يحوي أخطاء لغوية، مولد النص العربي مفيد لمصممي المواقع على وجه الخصوص، حيث يحتاج العميل فى كثير من الأحيان أن يطلع على صورة حقيقية لتصميم الموقع.";

// TODO: استبدل النصوص المؤقتة بالأسئلة الحقيقية
function createPlaceholders(categoryId: FaqCategoryId, count: number): FaqItem[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `${categoryId}-${index + 1}`,
    categoryId,
    question: placeholderQuestion,
    answer: placeholderAnswer,
  }));
}

export const faqs: FaqItem[] = [
  ...createPlaceholders("general", 12),
  ...createPlaceholders("account", 4),
  ...createPlaceholders("wallet", 4),
  ...createPlaceholders("auctions", 6),
  ...createPlaceholders("support", 3),
];