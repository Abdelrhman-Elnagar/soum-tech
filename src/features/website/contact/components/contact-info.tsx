import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MailOpen,
  Megaphone,
  MessageCircleMore,
  PhoneCall,
  type LucideIcon,
} from "lucide-react";

import { InstagramIcon, LinkedinIcon, XIcon } from "./social-icons";

type InfoCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  children: ReactNode;
};

function InfoCard({ icon: Icon, title, description, children }: InfoCardProps) {
  return (
    <div className="flex flex-col rounded-xl border border-gray-100 bg-white p-4 shadow-[0_2px_14px_rgba(16,29,58,0.06)]">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF3DC] text-[#EEA820]">
        <Icon size={20} aria-hidden="true" />
      </span>

      <h3 className="mt-3 text-base font-bold text-[#101D3A]">{title}</h3>

      <p className="mt-1.5 min-h-12 text-xs leading-6 text-gray-500">
        {description}
      </p>

      <div className="mt-4">{children}</div>
    </div>
  );
}

const socialLinks = [
  { label: "X", href: "#", icon: XIcon, className: "text-[#EEA820]" },
  { label: "LinkedIn", href: "#", icon: LinkedinIcon, className: "text-[#0A66C2]" },
  { label: "Instagram", href: "#", icon: InstagramIcon, className: "text-[#EEA820]" },
];

export function ContactInfo() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#101D3A]">هل تريد المساعدة؟</h2>

      <p className="mt-4 max-w-xl text-sm leading-8 text-[#101D3A]">
        يسرنا أن نكون بجانبك في كل خطوة، فلا تتردد في الاتصال بنا إذا كنت
        بحاجة إلى أي مساعدة أو لديك أي استفسارات.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InfoCard
          icon={MessageCircleMore}
          title="المحادثة المباشرة"
          description="تواصل مع فريق سومتك عبر واتس اب"
        >
          <Link
            href="https://wa.me/966556349763"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#101D3A] transition-colors hover:text-[#EEA820]"
          >
            <ArrowLeft size={14} aria-hidden="true" className="text-gray-400" />
            ابدا الان
          </Link>
        </InfoCard>

        <InfoCard
          icon={PhoneCall}
          title="تواصل معنا"
          description="اتصل بخدمة عملاء منصة سومتك مباشرة"
        >
          <a
            href="tel:+966556349763"
            dir="ltr"
            className="inline-block text-sm font-bold text-[#101D3A] transition-colors hover:text-[#EEA820]"
          >
            +966 55 634 9763
          </a>
        </InfoCard>

        <InfoCard
          icon={MailOpen}
          title="راسلنا"
          description="تحدث معنا عبر بريد منصة سومتك التالي"
        >
          <a
            href="mailto:info@soum.tech"
            dir="ltr"
            className="inline-block text-sm font-bold text-[#101D3A] transition-colors hover:text-[#EEA820]"
          >
            info@soum.tech
          </a>
        </InfoCard>

        <InfoCard
          icon={Megaphone}
          title="حساباتنا"
          description="تابع احدث الأخبار والمستجدات على منصات التواصل الاجتماعي"
        >
          <div className="flex items-center gap-2">
            {socialLinks.map(({ label, href, icon: Icon, className }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex h-9 w-9 items-center justify-center rounded-md border border-gray-100 transition-colors hover:bg-[#F6F7FA] ${className}`}
              >
                <Icon />
              </a>
            ))}
          </div>
        </InfoCard>
      </div>
    </div>
  );
}