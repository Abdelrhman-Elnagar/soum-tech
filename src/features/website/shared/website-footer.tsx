import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import soumtechLogo from "@/assets/logos/soumtech-logo-invert.svg"; // النسخة الغامقة مش invert

const mainLinks = [
  { label: "الضوابط الإعلانية الصادرة من الهيئة", href: "/advertising-rules" },
  { label: "الشروط والأحكام", href: "/terms" },
  { label: "ترخيص الهيئة العامة للعقار", href: "/license" },
  { label: "تواصل معنا", href: "/contact" },
];

const sectionLinks = [
  { label: "مكتبة الدعم", href: "/support" },
  { label: "الأسئلة الشائعة", href: "/faq" },
];

// const socialLinks = [
//   { label: "Instagram", href: "#", icon: Instagram, color: "#E1306C" },
//   { label: "Twitter", href: "#", icon: Twitter, color: "#1DA1F2" },
//   { label: "LinkedIn", href: "#", icon: Linkedin, color: "#0A66C2" },
// ];

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="text-sm font-bold text-[#101D3A]">{children}</h2>
      <div
        className="mt-2 h-[3px] w-7 rounded-full"
        style={{ backgroundColor: "#EEA820" }}
      />
    </div>
  );
}

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export function WebsiteFooter() {
  return (
    <footer className="relative z-10 bg-white text-[#757575] shadow-[0_-10px_30px_rgba(16,29,58,0.12)]">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr_1fr] lg:gap-8">
          {/* Brand */}
          <div className="flex flex-col items-start gap-5">
            <Link href="/" aria-label="سومتك - الصفحة الرئيسية" className="inline-flex">
              <Image
                src={soumtechLogo}
                alt="SoumTech"
                className="h-19 w-auto object-contain"
              />
            </Link>

            <p className="max-w-[300px] text-xs leading-6 text-[#757575]">
              منصة متخصصة في المزادات العقارية، تتيح لك استكشاف الفرص العقارية
              ومتابعة المزادات بكل سهولة.
            </p>
{/* 
            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, href, icon: Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[#101D3A]/10 transition-colors hover:bg-[#F6F7FA]"
                >
                  <Icon size={15} style={{ color }} />
                </a>
              ))}
            </div> */}
          </div>

          {/* Main menu */}
          <div>
            <FooterHeading>القائمة الرئيسية</FooterHeading>
            <ul className="flex flex-col gap-5">
              {mainLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#444] transition-colors hover:text-[#EEA820]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sections */}
          <div>
            <FooterHeading>الأقسام</FooterHeading>
            <ul className="flex flex-col gap-5">
              {sectionLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#444] transition-colors hover:text-[#EEA820]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>تواصل معنا</FooterHeading>
            <ul className="flex flex-col gap-5 text-xs text-[#9A9A9A]">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="shrink-0" />
                <span>الرياض حي الملك فيصل، السعودية</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <a href="tel:+966570212216" dir="ltr" className="hover:text-[#EEA820]">
                  +966 570 212 216
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                <a href="mailto:info@soum.tech" dir="ltr" className="hover:text-[#EEA820]">
                  info@soum.tech
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-[#101D3A]/10 pt-6">
            <p className="text-sm text-[#757575]">
              © جميع الحقوق محفوظة - لـ سومتك <CurrentYear />
            </p>
        </div>
      </div>
    </footer>
  );
}