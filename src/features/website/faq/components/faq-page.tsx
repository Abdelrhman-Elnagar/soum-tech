import { FaqExplorer } from "./faq-explorer";

export function FaqPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <div className="mb-12">
        <h1 className="text-3xl font-extrabold text-[#101D3A]">
          الأسئلة الشائعة
        </h1>
        <div className="mt-2 h-[3px] w-7 rounded-full bg-[#EEA820]" />
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#101D3A]">
          عندك سؤال ومحتاج جواب؟
        </h2>
        <p className="mt-2 text-xs text-gray-500">
          تعرف على الأسئلة الأكثر شيوعا على موقعنا
        </p>
      </div>

      <FaqExplorer />
    </section>
  );
}