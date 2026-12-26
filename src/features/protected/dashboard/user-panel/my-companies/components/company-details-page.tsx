import Image from "next/image";
import { notFound } from "next/navigation";

import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import {
  getCompanyById,
  getCompanyMembers,
  getCompanyProperties,
} from "../services/companies.service";
import {
  buildCompanyPageHref,
  parseCompanySearchParams,
  type RawSearchParams,
} from "../utils/companies-search-params";

import { MembersTable } from "./members-table";
import { PropertiesExport } from "./properties-export";

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";

export async function CompanyDetailsPage({
  companyId,
  searchParams,
}: {
  companyId: string;
  searchParams: RawSearchParams;
}) {
  const company = await getCompanyById(companyId);
  if (!company) notFound();

  const { membersPage, propertiesPage } = parseCompanySearchParams(searchParams);
  const [members, properties] = await Promise.all([
    getCompanyMembers(companyId, membersPage),
    getCompanyProperties(companyId, propertiesPage),
  ]);

  const facts = [
    { label: "السجل التجاري", value: company.registrationNumber },
    { label: "رقم المعلن", value: company.advertiserNumber },
    { label: "رقم الجوال", value: company.phone },
  ].filter((fact) => fact.value);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-gradient-to-l from-[#0A2A43] to-[#1D4E6F] p-8 text-white">
        <div className="flex items-center gap-4">
          <Image src={company.logo} alt="" className="h-20 w-36 rounded-md object-cover" />
          <div>
            <h1 className="text-lg font-bold">{company.name}</h1>
            <p className="mt-1 text-sm text-white/60">{company.email}</p>
          </div>
        </div>

        <dl className="flex flex-wrap divide-x divide-x-reverse divide-white/30">
          {facts.map((fact) => (
            <div key={fact.label} className="px-8 text-center">
              <dt className="text-sm text-white/70">{fact.label}</dt>
              <dd className="mt-3 text-xl font-bold tabular-nums">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <MembersTable key={members.page} companyId={companyId} members={members.items}>
        <DashboardPagination
          page={members.page}
          pageCount={members.pageCount}
          buildHref={(p) => buildCompanyPageHref(companyId, { membersPage: p, propertiesPage: properties.page })}
          className="border-t border-gray-200 px-6 py-4"
        />
      </MembersTable>

      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
          <h2 className="text-lg font-bold text-[#101D3A]">العقارات</h2>
          <PropertiesExport companyId={companyId} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse">
            <thead className="bg-gray-100/70">
              <tr>
                <th className={`${th} ps-6`}>رقم الصفقة</th>
                <th className={th}>اسم الصفقة</th>
                <th className={th}>عدد الأصول</th>
                <th className={th}>تاريخ البداية</th>
                <th className={`${th} pe-6`}>تاريخ الانتهاء</th>
              </tr>
            </thead>
            <tbody>
              {properties.items.length === 0 && (
                <tr><td colSpan={5} className="py-12 text-center text-sm text-gray-500">لا توجد عقارات بعد</td></tr>
              )}
              {properties.items.map((property) => (
                <tr key={property.id} className="border-b border-gray-100 last:border-b-0">
                  <td className={`${td} ps-6`}>{property.number}</td>
                  <td className={td}>{property.name}</td>
                  <td className={td}>{property.assetsCount}</td>
                  <td className={td}>{property.startDate}</td>
                  <td className={`${td} pe-6`}>{property.endDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <DashboardPagination
          page={properties.page}
          pageCount={properties.pageCount}
          buildHref={(p) => buildCompanyPageHref(companyId, { membersPage: members.page, propertiesPage: p })}
          className="border-t border-gray-200 px-6 py-4"
        />
      </section>
    </div>
  );
}
