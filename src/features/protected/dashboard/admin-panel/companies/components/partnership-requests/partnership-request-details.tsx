import Image from "next/image";
import {
  Archive,
  Building2,
  CircleUser,
  Download,
  Eye,
  FileText,
  Hash,
  IdCard,
  Mail,
  Paperclip,
  Smartphone,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { PartnershipRequestDecisionButtons } from "./partnership-request-actions";

import type { PartnershipRequestDetails } from "../../types/partnership-request.types";

type PartnershipRequestDetailsProps = {
  request: PartnershipRequestDetails;
};

export function PartnershipRequestDetailsView({
  request,
}: PartnershipRequestDetailsProps) {
  const { company, sender, attachments } = request;

  return (
    <div className="space-y-5">
      {/* Title + decision buttons */}
      <div className="flex items-center justify-between gap-4 rounded-xl bg-white px-6 py-4 shadow-sm">
        <h2 className="text-base font-bold text-[#101D3A]">تفاصيل الطلب</h2>

        {request.status === "new" && (
          <PartnershipRequestDecisionButtons requestId={request.id} />
        )}
      </div>

      {/* Company banner */}
      <div className="flex h-40 items-center gap-5 rounded-xl bg-[linear-gradient(to_left,#0B2A45,#1E5073)] px-5">
        <div className="relative flex size-30 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
          {company.logo ? (
            <Image
              src={company.logo}
              alt={company.name}
              className="size-full object-contain p-5"
            />
          ) : (
            <span className="text-4xl font-bold text-brand-navy">
              {company.name.charAt(0)}
            </span>
          )}
        </div>

        <p className="text-xl font-bold text-white">{company.name}</p>
      </div>

      {/* Info (right) + attachments (left) */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,390px)]">
        <div className="space-y-5">
          <InfoCard icon={Archive} title="معلومات الشركة">
            <InfoField icon={Building2} label="اسم الشركة" value={company.name} />
            <InfoField
              icon={Hash}
              label="السجل التجاري"
              value={company.commercialRegisterNumber}
              ltr
            />
            <InfoField
              icon={Hash}
              label="رقم رخصة فال للمزادات"
              value={company.falLicenseNumber}
              ltr
            />
            <InfoField
              icon={Hash}
              label="الرقم الضريبي"
              value={company.taxNumber}
              ltr
            />
          </InfoCard>

          <InfoCard icon={UserRound} title="معلومات مرسل الطلب">
            <InfoField icon={CircleUser} label="الاسم الكامل" value={sender.fullName} />
            <InfoField
              icon={IdCard}
              label="رقم الهوية"
              value={sender.identityNumber}
              ltr
            />
            <InfoField
              icon={Smartphone}
              label="رقم الجوال"
              value={sender.phone}
              ltr
            />
            <InfoField
              icon={Mail}
              label="البريد الالكتروني"
              value={sender.email}
              ltr
            />
          </InfoCard>
        </div>

        <section className="self-start overflow-hidden rounded-xl border border-gray-200 bg-white">
          <CardHeader icon={Paperclip} title="المرفقات" />

          <ul className="space-y-3 p-5">
            {attachments.map((file) => (
              <li
                key={file.id}
                className="flex items-center gap-3 rounded-lg bg-gray-50 p-3"
              >
                <FileText size={32} className="shrink-0 text-brand-navy" />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#101D3A]">
                    {file.label}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-400">{file.sizeLabel}</p>
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={file.url}
                    download
                    aria-label={`تحميل ${file.label}`}
                    className="text-[#EEA820] transition-opacity hover:opacity-70"
                  >
                    <Download size={20} />
                  </a>
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`عرض ${file.label}`}
                    className="text-brand-navy transition-opacity hover:opacity-70"
                  >
                    <Eye size={20} />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

/* ---------- Small building blocks ---------- */

function CardHeader({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <header className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
      <span className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-brand-navy">
        <Icon size={16} />
      </span>
      <h3 className="text-sm font-bold text-[#101D3A]">{title}</h3>
    </header>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <CardHeader icon={icon} title={title} />
      <div className="grid gap-x-8 gap-y-8 p-6 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function InfoField({
  icon: Icon,
  label,
  value,
  ltr = false,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  /** numbers / emails read left-to-right but stay aligned to the start */
  ltr?: boolean;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs text-gray-400">
        <Icon size={18} className="shrink-0 text-gray-500" />
        {label}
      </div>

      <p
        dir={ltr ? "ltr" : undefined}
        className={`text-sm font-semibold text-brand-navy ${ltr ? "text-right" : ""}`}
      >
        {value}
      </p>
    </div>
  );
}