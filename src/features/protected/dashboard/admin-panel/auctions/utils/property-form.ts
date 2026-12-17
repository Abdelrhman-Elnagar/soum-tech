import type {
  ImageItem,
  PropertyFormErrors,
  PropertyFormValues,
} from "../types/property-form.types";

export const wizardSteps = [
  { title: "نوع العقار", subtitle: "ادخل تفاصيل نوع العقار" },
  { title: "تفاصيل العقار", subtitle: "ادخل تفاصيل العقار" },
  { title: "تفاصيل المزاد", subtitle: "ادخل تفاصيل المزاد" },
] as const;

export function emptyPropertyForm(): PropertyFormValues {
  return {
    dealName: "",
    city: "",
    district: "",
    dealType: "",
    propertyType: "",
    streetName: "",
    mainImage: null,
    gallery: [],
    description: "",
    youtubeUrl: "",
    north: "",
    south: "",
    east: "",
    west: "",
    area: "",
    landNumber: "",
    planNumber: "",
    streetsCount: "",
    deedNumber: "",
    notes: "",
    hasDisputes: "",
    startDate: "",
    endDate: "",
    openingPrice: "",
    bidStep: "",
    closingPrice: "",
    deposit: "",
    attachment: null,
  };
}

/** Required fields of each step (the ones with a red * in the Figma). */
const requiredByStep: Array<Array<keyof PropertyFormValues>> = [
  [
    "dealName",
    "city",
    "district",
    "dealType",
    "propertyType",
    "streetName",
    "mainImage",
    "gallery",
    "description",
    "youtubeUrl",
  ],
  [
    "north",
    "south",
    "east",
    "west",
    "area",
    "landNumber",
    "planNumber",
    "streetsCount",
    "deedNumber",
    "notes",
    "hasDisputes",
  ],
  ["startDate", "endDate", "openingPrice", "bidStep", "deposit", "attachment"],
];

const isEmpty = (value: PropertyFormValues[keyof PropertyFormValues]) => {
  if (value === null) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  return false;
};

export function validateStep(
  step: number,
  values: PropertyFormValues,
): PropertyFormErrors {
  const errors: PropertyFormErrors = {};

  requiredByStep[step].forEach((key) => {
    if (isEmpty(values[key])) errors[key] = "هذا الحقل مطلوب";
  });

  if (
    step === 2 &&
    !errors.endDate &&
    values.startDate &&
    values.endDate <= values.startDate
  ) {
    errors.endDate = "يجب أن يكون تاريخ النهاية بعد تاريخ البداية";
  }

  return errors;
}

export const hasErrors = (errors: PropertyFormErrors) =>
  Object.keys(errors).length > 0;

/** -1 when every step is valid. */
export function firstInvalidStep(values: PropertyFormValues) {
  return wizardSteps.findIndex((_, step) => hasErrors(validateStep(step, values)));
}

export function toImageItem(file: File, index = 0): ImageItem {
  return {
    id: `${file.name}-${Date.now()}-${index}`,
    name: file.name,
    url: URL.createObjectURL(file),
    file,
  };
}
