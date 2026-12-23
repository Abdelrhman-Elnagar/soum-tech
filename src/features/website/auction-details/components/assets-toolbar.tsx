import Link from "next/link";
import { LayoutGrid, List } from "lucide-react";

import type { AssetsView } from "../types/auction-asset.types";

const options = [
  { value: "cards", label: "عرض البطاقات", Icon: LayoutGrid },
  { value: "list", label: "عرض القائمة", Icon: List },
] as const;

export function AssetsToolbar({ view, basePath }: { view: AssetsView; basePath: string }) {
  return (
    <div className="mb-6 flex items-center gap-2">
      {options.map(({ value, label, Icon }) => (
        <Link
          key={value}
          href={`${basePath}?view=${value}`}
          aria-label={label}
          aria-current={view === value ? "true" : undefined}
          className={`rounded-lg p-2 ${view === value ? "bg-[#101D3A] text-white" : "bg-gray-100 text-gray-500"}`}
        >
          <Icon size={20} />
        </Link>
      ))}
    </div>
  );
}