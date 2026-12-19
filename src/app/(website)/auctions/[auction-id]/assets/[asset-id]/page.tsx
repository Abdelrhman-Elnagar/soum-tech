import {
  AssetDetailsPage,
  type AssetDetailsParams,
} from "@/features/website/asset-details/components/asset-details-page";

type AssetRouteProps = {
  params: AssetDetailsParams;
};

export default function AssetRoute({ params }: AssetRouteProps) {
  return <AssetDetailsPage params={params} />;
}
