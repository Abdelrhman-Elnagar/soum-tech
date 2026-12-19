import { emptyMyPropertyForm } from "../utils/my-auctions-form";

import type { MyAuction, MyAuctionStatus, MyPropertyFormValues } from "../types/my-auctions.types";

const statuses: MyAuctionStatus[] = [
  "ended",
  "rejected",
  "approved",
  "awaiting-documentation",
  "awaiting-approval",
];

const names = ["الصفا والمروة", "الاخلاص", "النخيل", "الواحة"];

function makeAuctions(count: number, prefix: string): MyAuction[] {
  return Array.from({ length: count }, (_, i) => {
    const status = statuses[i % statuses.length];
    const notStarted = status === "awaiting-documentation" || status === "awaiting-approval";

    return {
      id: `${prefix}-${i + 1}`,
      number: String(123789 + i),
      name: names[i % names.length],
      assetsCount: 20 + ((i * 7) % 30),
      remainingTime: notStarted ? null : "00:00:00:00",
      status,
      ...(status === "rejected" && {
        rejectionReason: "بيانات الصك غير مطابقة للمستندات المرفقة.",
      }),
    };
  });
}

// Totals match the Figma: عقاراتي (22) and عقارات الشركات (153).
export const myAuctionsMock: Record<"mine" | "companies", MyAuction[]> = {
  mine: makeAuctions(22, "mine"),
  companies: makeAuctions(153, "company"),
};

/** Options of the "طرح الاسم" select in the إضافة مزاد modal. */
export const auctionNameOptionsMock = ["الصفا والمروة", "الاخلاص", "النخيل", "الواحة"];

/** What the edit form starts with (sample values until the API exists). */
export function myPropertyFormMock(): MyPropertyFormValues {
  return {
    ...emptyMyPropertyForm(),
    assetName: "الصفا والمروة",
    city: "الرياض",
    district: "الزهور",
    auctionType: "مزاد علني",
    propertyType: "عمارة تجارية",
    streetName: "شارع الملك عبد العزيز",
    mainImage: { id: "main", name: "property-main.jpg", url: "" },
    gallery: [{ id: "g1", name: "property-1.jpg", url: "" }],
    description: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة.",
    youtubeUrl: "https://www.youtube.com/watch?v=D53WnYt9lQE",
    location: "https://maps.google.com/?q=24.7136,46.6753",
    north: "شارع 20 متر",
    south: "ملك الغير",
    east: "شارع 15 متر",
    west: "ملك الغير",
    area: "325.22",
    landNumber: "1250",
    planNumber: "3321",
    streetsCount: "2",
    deedNumber: "310104001234",
    notes: "لا توجد",
    hasDisputes: "no",
    isLeased: "no",
    startDate: "2026-12-20T10:00",
    endDate: "2026-12-27T10:00",
    openingPrice: "1200000",
    bidStep: "5000",
    deposit: "2480",
    attachment: { name: "deed.pdf" },
  };
}
