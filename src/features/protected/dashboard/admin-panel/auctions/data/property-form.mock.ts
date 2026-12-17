import { emptyPropertyForm } from "../utils/property-form";

import type { PropertyFormValues } from "../types/property-form.types";

/** What the edit forms start with (the Figma sample values). */
export function propertyFormMock(): PropertyFormValues {
  return {
    ...emptyPropertyForm(),
    dealName: "الصفا والمروة",
    city: "الرياض",
    district: "الزهور",
    dealType: "للبيع",
    propertyType: "عمارة تجارية",
    streetName: "شارع الملك عبد العزيز عبدالله",
    mainImage: { id: "main", name: "property-main.jpg", url: "" },
    gallery: [
      { id: "g1", name: "property-1.jpg", url: "" },
      { id: "g2", name: "property-2.jpg", url: "" },
    ],
    description:
      "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربي.",
    youtubeUrl: "https://www.youtube.com/watch?v=D53WnYt9lQE&t=24s",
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
    startDate: "2026-12-20T10:00",
    endDate: "2026-12-27T10:00",
    openingPrice: "1200000",
    bidStep: "5000",
    closingPrice: "",
    deposit: "2480",
    attachment: { name: "deed.pdf" },
  };
}
