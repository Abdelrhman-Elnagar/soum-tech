import type { Company } from "../../types/company.types";

type CompaniesTableProps = {
  companies: Company[];
};

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";

export function CompaniesTable({ companies }: CompaniesTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[820px] border-collapse">
        <thead className="bg-gray-100/70">
          <tr>
            <th className={`${th} ps-6`}>اسم الشركة</th>
            <th className={th}>اسم صاحب الشركة</th>
            <th className={th}>رقم الجوال</th>
            <th className={th}>الايميل</th>
            <th className={`${th} pe-6`}>السجل التجاري</th>
          </tr>
        </thead>

        <tbody>
          {companies.length === 0 && (
            <tr>
              <td colSpan={5} className="py-12 text-center text-sm text-gray-400">
                لا توجد شركات مطابقة للبحث
              </td>
            </tr>
          )}

          {companies.map((company) => (
            <tr
              key={company.id}
              className="border-b border-gray-100 last:border-b-0"
            >
              <td className={`${td} ps-6`}>{company.name}</td>
              <td className={td}>{company.ownerName}</td>
              <td className={td}>
                <span dir="ltr">{company.phone}</span>
              </td>
              <td className={td}>
                <span dir="ltr">{company.email}</span>
              </td>
              <td className={`${td} pe-6`}>
                <span dir="ltr">{company.commercialRegisterNumber}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}