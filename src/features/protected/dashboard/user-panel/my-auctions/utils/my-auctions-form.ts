import type {
  ContractValues,
  MyPropertyFormErrors,
  MyPropertyFormValues,
} from "../types/my-auctions.types";
import type { ImageItem } from "../../../shared/types/form.types";

export const wizardSteps = [
  { title: "نوع العقار", subtitle: "ادخل تفاصيل نوع العقار" },
  { title: "تفاصيل العقار", subtitle: "ادخل تفاصيل العقار" },
  { title: "تفاصيل المزاد", subtitle: "ادخل تفاصيل المزاد" },
] as const;

// TODO: replace with the lookup values from the backend.
export const contractTypeOptions = ["عقد إيجار سكني", "عقد إيجار تجاري", "عقد إيجار موحد"] as const;
export const contractStatusOptions = ["ساري", "منتهي", "قارب على الانتهاء"] as const;

export const REQUIRED_MESSAGE = "هذا الحقل مطلوب";

export function emptyContract(): ContractValues {
  return {
    id: `contract-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    contractType: "",
    unitNumber: "",
    contractStatus: "",
    startDate: "",
    endDate: "",
    annualRent: "",
    duration: "",
    paidRentPeriod: "",
    nextDue: "",
  };
}

export function emptyMyPropertyForm(): MyPropertyFormValues {
  return {
    assetName: "",
    city: "",
    district: "",
    auctionType: "",
    propertyType: "",
    streetName: "",
    mainImage: null,
    gallery: [],
    description: "",
    youtubeUrl: "",
    location: "",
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
    isLeased: "",
    contracts: [],
    startDate: "",
    endDate: "",
    openingPrice: "",
    bidStep: "",
    closingPrice: "",
    deposit: "",
    attachment: null,
  };
}

type TopLevelKey = Exclude<keyof MyPropertyFormValues, "contracts">;

/** Required fields of each step (the ones with a red * in the Figma). */
const requiredByStep: TopLevelKey[][] = [
  [
    "assetName",
    "city",
    "district",
    "auctionType",
    "propertyType",
    "streetName",
    "mainImage",
    "gallery",
    "description",
    "youtubeUrl",
    "location",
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
    "isLeased",
  ],
  ["startDate", "endDate", "openingPrice", "bidStep", "deposit", "attachment"],
];

const requiredContractFields: Array<keyof ContractValues> = [
  "contractType",
  "unitNumber",
  "contractStatus",
  "startDate",
  "endDate",
  "annualRent",
  "duration",
  "paidRentPeriod",
  "nextDue",
];

const isEmpty = (value: unknown) => {
  if (value === null) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  return false;
};

function validateContracts(values: MyPropertyFormValues) {
  const result: NonNullable<MyPropertyFormErrors["contracts"]> = {};

  values.contracts.forEach((contract) => {
    const contractErrors: Partial<Record<keyof ContractValues, string>> = {};

    requiredContractFields.forEach((key) => {
      if (isEmpty(contract[key])) contractErrors[key] = REQUIRED_MESSAGE;
    });

    if (
      !contractErrors.endDate &&
      contract.startDate &&
      contract.endDate <= contract.startDate
    ) {
      contractErrors.endDate = "يجب أن يكون تاريخ النهاية بعد تاريخ البداية";
    }

    if (Object.keys(contractErrors).length) result[contract.id] = contractErrors;
  });

  return result;
}

export function validateStep(step: number, values: MyPropertyFormValues): MyPropertyFormErrors {
  const errors: MyPropertyFormErrors = {};

  requiredByStep[step].forEach((key) => {
    if (isEmpty(values[key])) errors[key] = REQUIRED_MESSAGE;
  });

  if (step === 1 && values.isLeased === "yes") {
    const contractErrors = validateContracts(values);
    if (Object.keys(contractErrors).length) errors.contracts = contractErrors;
  }

  if (step === 2 && !errors.endDate && values.startDate && values.endDate <= values.startDate) {
    errors.endDate = "يجب أن يكون تاريخ النهاية بعد تاريخ البداية";
  }

  return errors;
}

export const hasErrors = (errors: MyPropertyFormErrors) => Object.keys(errors).length > 0;

/** -1 when every step is valid. */
export function firstInvalidStep(values: MyPropertyFormValues) {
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
