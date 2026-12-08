import Link from "next/link";

import { faqs } from "@/features/website/faq/data/faq.data";
import { FaqList } from "@/features/website/faq/components/faq-accordion";

const previewItems = faqs.filter((faq) => faq.categoryId === "general").slice(0, 6);

export function ContactFaq() {
  return (
    <section className="mx-auto mt-20 max-w-[1000px]">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-[#101D3A]">
          عندك سؤال ومحتاج جواب؟
        </h2>
        <p className="mt-2 text-xs text-gray-500">
          تعرف على الأسئلة الأكثر شيوعا على موقعنا
        </p>
      </div>

      <FaqList items={previewItems} defaultOpenId={previewItems[1]?.id} />

      <div className="mt-6 flex justify-center">
        <Link
          href="/faq"
          className="rounded-lg border border-[#EEA820] px-14 py-3.5 text-sm font-semibold text-[#EEA820] transition-colors hover:bg-[#EEA820] hover:text-white"
        >
          عرض المزيد
        </Link>
      </div>
    </section>
  );
}