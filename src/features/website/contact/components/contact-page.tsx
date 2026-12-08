import { ContactFaq } from "./contact-faq";
import { ContactForm } from "./contact-form";
import { ContactInfo } from "./contact-info";

export function ContactPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <div className="mb-12">
        <h1 className="text-3xl font-extrabold text-[#101D3A]">تواصل معنا</h1>
        <div className="mt-2 h-[3px] w-7 rounded-full bg-[#EEA820]" />
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-12">
        <ContactInfo />
        <ContactForm />
      </div>

      <ContactFaq />
    </section>
  );
}