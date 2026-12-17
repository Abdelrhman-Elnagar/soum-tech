export type FileItem = { name: string; file?: File };

/** url is empty when the image only exists as a name (no preview yet). */
export type ImageItem = FileItem & { id: string; url: string };

/** "edit-auction" = تعديل البيانات from the list, the other two are inside an auction. */
export type PropertyFormMode = "edit-auction" | "edit-property" | "add-property";

export type PropertyFormValues = {
  /* Step 1 - نوع العقار */
  dealName: string;
  city: string;
  district: string;
  dealType: string;
  propertyType: string;
  streetName: string;
  mainImage: ImageItem | null;
  gallery: ImageItem[];
  description: string;
  youtubeUrl: string;

  /* Step 2 - تفاصيل العقار */
  north: string;
  south: string;
  east: string;
  west: string;
  area: string;
  landNumber: string;
  planNumber: string;
  streetsCount: string;
  deedNumber: string;
  notes: string;
  hasDisputes: "yes" | "no" | "";

  /* Step 3 - تفاصيل المزاد */
  startDate: string;
  endDate: string;
  openingPrice: string;
  bidStep: string;
  /** optional: a cap to close the auction */
  closingPrice: string;
  deposit: string;
  attachment: FileItem | null;
};

export type PropertyFormErrors = Partial<Record<keyof PropertyFormValues, string>>;

/** Keys whose value is a plain string (the ones a text input can edit). */
export type StringFieldKey = {
  [K in keyof PropertyFormValues]: PropertyFormValues[K] extends string ? K : never;
}[keyof PropertyFormValues];

export type UpdateField = <K extends keyof PropertyFormValues>(
  key: K,
  value: PropertyFormValues[K],
) => void;
