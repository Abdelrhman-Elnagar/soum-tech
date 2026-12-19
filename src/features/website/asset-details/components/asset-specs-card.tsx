import { SectionTitle } from "./section-title";

import type { AssetSpec } from "../types/asset-details.types";

type AssetSpecsCardProps = {
  description: string;
  specs: AssetSpec[];
};

export function AssetSpecsCard({ description, specs }: AssetSpecsCardProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <header className="border-b border-gray-200 bg-gray-50 px-4 pb-3 pt-4">
        <SectionTitle>التفاصيل</SectionTitle>
      </header>

      <div className="space-y-6 p-4">
        <p className="text-sm leading-8 text-[#101D3A]">{description}</p>

        {/* label, value, label, value ... two pairs per row on wide screens */}
        <dl className="grid grid-cols-[88px_1fr] items-center gap-x-3 gap-y-4 sm:grid-cols-[88px_1fr_72px_1fr]">
          {specs.map((spec) => (
            <div key={spec.label} className="contents">
              <dt className="text-xs font-bold leading-5 text-[#101D3A]">{spec.label}</dt>
              <dd className="rounded-lg border border-gray-100 bg-gray-50 px-4 py-3 text-xs text-[#101D3A]">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
