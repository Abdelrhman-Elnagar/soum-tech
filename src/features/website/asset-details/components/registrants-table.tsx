import { AssetExportButtons } from "./asset-export-buttons";
import { SectionTitle } from "./section-title";

import type { Registrant } from "../types/asset-details.types";

type RegistrantsTableProps = {
  assetId: string;
  registrants: Registrant[];
};

const grid =
  "grid min-w-[560px] grid-cols-[1.2fr_1fr_1.2fr_1.4fr_0.8fr] items-center gap-2 px-4";

export function RegistrantsTable({ assetId, registrants }: RegistrantsTableProps) {
  return (
    <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between gap-4">
        <SectionTitle>المسجلين في المزاد</SectionTitle>
        <AssetExportButtons assetId={assetId} section="registrants" formats={["xls"]} />
      </div>

      <div className="overflow-x-auto">
        <div className={`${grid} h-10 rounded-lg bg-gray-100 text-xs text-gray-500`}>
          <span>الاسم</span>
          <span>رقم المضرب</span>
          <span>رقم الهوية</span>
          <span>الهاتف</span>
          <span>لدية رصيد</span>
        </div>

        <ul className="mt-3 space-y-3">
          {registrants.map((person) => (
            <li
              key={person.id}
              className={`${grid} h-[70px] rounded-lg bg-gray-100 text-sm text-[#101D3A]`}
            >
              <span className="font-bold">{person.name}</span>
              <span className="tabular-nums">{person.bidderNumber}</span>
              <span className="tabular-nums">{person.nationalId}</span>
              <span dir="ltr" className="text-end tabular-nums">
                {person.phone}
              </span>
              <span className="text-xs text-gray-500">{person.hasBalance ? "نعم" : "لا"}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
