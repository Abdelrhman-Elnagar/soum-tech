import assetImage from "@/assets/images/auctions/auction-1.png"; // مؤقت: بدّلها بصور الأصل

import type { AuctionAsset } from "@/features/website/auction-details/types/auction-asset.types";
import type { Auction } from "@/features/website/auction/types/auction.types";

import type { AssetDetails, Registrant, TopBidder } from "../types/asset-details.types";

const minutesAgo = (minutes: number) =>
  new Date(Date.now() - minutes * 60_000).toISOString();

export function buildAssetDetails(
  auction: Auction,
  asset: AuctionAsset,
): AssetDetails {
  const hasBids = asset.status !== "upcoming";

  const topBidders: TopBidder[] = hasBids
    ? [
        { id: "b1", name: "سلطان", bidderNumber: "89769", amount: asset.currentPrice, placedAt: minutesAgo(5) },
        { id: "b2", name: "فهد", bidderNumber: "89769", amount: asset.currentPrice - 30, placedAt: minutesAgo(7) },
        { id: "b3", name: "محمد", bidderNumber: "89769", amount: asset.currentPrice - 60, placedAt: minutesAgo(10) },
      ]
    : [];

  const registrants: Registrant[] = Array.from({ length: 3 }, (_, index) => ({
    id: `r${index + 1}`,
    name: "فهد محمد",
    bidderNumber: "63443",
    nationalId: "1030764169",
    phone: "+966303245323",
    hasBalance: true,
  }));

  return {
    auction,
    asset,
    contactPhone: "0537588801",
    // TODO: real gallery - the same placeholder repeated for now
    images: Array.from({ length: 6 }, () => assetImage),
    priceBreakdown: [
      { key: "pricePerMeter", label: "سعر المتر", amount: asset.pricePerMeter },
      { key: "total", label: "الاجمالي", amount: 2049 },
      { key: "brokerageTax", label: "ضريبة السعي", amount: 75.5 },
      { key: "brokerageFee", label: "السعي", amount: 2.5 },
    ],
    bidStep: 30,
    falLicenseNumber: "1234567890",
    auctionApprovalNumber: "1234567890",
    description:
      "فيلا فاخرة في حي الزهور، الرياض. تصميم عصري ومرافق متطورة. حديقة خلابة ومسبح خاص. مؤجرة بقيمة 40 ألف ريال سنويًا، وانتهاء عقد الإيجار في تاريخ 14 نوفمبر 2023م. فرصة للاستثمار في فيلا فاخرة وتحقيق عائد استثماري. احجز الآن قبل انتهاء العقد.",
    // Flows label, value, label, value (two pairs per row) - same order as the Figma
    specs: [
      { label: "نوع العقار", value: "فيلا سكنية جديدة" },
      { label: "نوع الصفقة", value: "للبيع" },
      { label: "المدينة", value: "الرياض" },
      { label: "الحي", value: "حي النسيم الغربي" },
      { label: "شمالاً", value: "فيلا رقم 8 بطول 320 م" },
      { label: "جنوباً", value: "فيلا رقم 8 بطول 320 م" },
      { label: "شرقاً", value: "رصيف حديقة بطول 320 م" },
      { label: "غرباً", value: "فيلا رقم 2 بطول 653 م" },
      { label: "مساحة العقار", value: "3420 متر مربع" },
      { label: "رقم الصك", value: "320 443 543 563" },
      { label: "هل يوجد جارج", value: "لا يوجد" },
      { label: "هل يوجد مكيف", value: "لا يوجد" },
      { label: "عدد دورات المياه", value: "فيلا رقم 8 بطول 320 م" },
      { label: "اسم الشارع", value: "شارع الاخلاص" },
    ],
    topBidders,
    registrants,
    // TODO: real links
    locationUrl: "#",
    profileUrl: "#",
  };
}
