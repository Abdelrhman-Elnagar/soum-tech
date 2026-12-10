
import type { Asset } from "../types/asset.types";
import { AssetTableRow } from "./asset-table-row";

type AssetsTableProps = {
  assets: Asset[];
  auctionId: string;
};

export function AssetsTable({
  assets,
  auctionId,
}: AssetsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full min-w-[750px] text-right">
        <thead className="bg-gray-50 text-sm text-gray-600">
          <tr>
            <th className="px-4 py-4 font-semibold">العقار</th>
            <th className="px-4 py-4 font-semibold">الموقع</th>
            <th className="px-4 py-4 font-semibold">المساحة</th>
            <th className="px-4 py-4 font-semibold">السعر الابتدائي</th>
            <th className="px-4 py-4 font-semibold">القيمة السوقية</th>
          </tr>
        </thead>

        <tbody>
          {assets.map((asset) => (
            <AssetTableRow
              key={asset.id}
              asset={asset}
              auctionId={auctionId}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
