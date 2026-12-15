import partnerLogo from "@/assets/images/partners/partner-1.png";
import profile1 from "@/assets/images/profile/profile-1.png";
import profile2 from "@/assets/images/profile/profile-2.png";
import profile3 from "@/assets/images/profile/profile-3.png";
import profile4 from "@/assets/images/profile/profile-4.png";
import profile5 from "@/assets/images/profile/profile-5.png";
import profile6 from "@/assets/images/profile/profile-6.png";

import type { Company } from "../types/company.types";
import type {
  PartnershipRequestDetails,
  PartnershipRequestStatus,
  Supervisor,
} from "../types/partnership-request.types";

const TOTAL_ROWS = 90; // 10 pages x 9 rows, like the Figma pagination

export const supervisorsMock: Supervisor[] = [
  { id: "sup-1", name: "يوسف النمري", avatar: profile1 },
  { id: "sup-2", name: "رامي جمال", avatar: profile2 },
  { id: "sup-3", name: "إيهاب محمد", avatar: profile3 },
  { id: "sup-4", name: "جميل عواد", avatar: profile4 },
  { id: "sup-5", name: "حسين عون", avatar: profile5 },
  { id: "sup-6", name: "يوسف محمد", avatar: profile6 },
];

const companyNames = [
  "شركة الاخلاص",
  "شركة أدير العقارية",
  "شركة النخبة للمزادات",
  "شركة الرياض للتجارة",
  "شركة البناء المتقدم",
  "شركة الأفق العقارية",
];

const ownerNames = [
  "محمد حاتم علي",
  "أحمد سالم",
  "خالد العتيبي",
  "سارة القحطاني",
  "فهد الدوسري",
  "نورة الشمري",
];

const pad = (value: number, length: number) =>
  String(value).padStart(length, "0");

export const companiesMock: Company[] = Array.from(
  { length: TOTAL_ROWS },
  (_, i) => ({
    id: `company-${i + 1}`,
    name: companyNames[i % companyNames.length],
    ownerName: ownerNames[i % ownerNames.length],
    phone: `+9665${pad(10000000 + i * 7351, 8)}`,
    email: `omar${i + 1}@gmail.com`,
    commercialRegisterNumber: `2025733${pad(i, 4)}`,
  }),
);

/** Same status / supervisor / "registered" mix as the Figma rows. */
const requestPattern: Array<{
  status: PartnershipRequestStatus;
  supervisorId: string | null;
  registeredInSoumtech: boolean;
}> = [
  { status: "new", supervisorId: null, registeredInSoumtech: true },
  { status: "accepted", supervisorId: "sup-6", registeredInSoumtech: false },
  { status: "rejected", supervisorId: null, registeredInSoumtech: true },
  { status: "accepted", supervisorId: null, registeredInSoumtech: false },
  { status: "new", supervisorId: null, registeredInSoumtech: true },
  { status: "accepted", supervisorId: "sup-6", registeredInSoumtech: false },
  { status: "new", supervisorId: null, registeredInSoumtech: false },
  { status: "rejected", supervisorId: "sup-6", registeredInSoumtech: true },
  { status: "rejected", supervisorId: "sup-6", registeredInSoumtech: true },
];

export const partnershipRequestsMock: PartnershipRequestDetails[] =
  Array.from({ length: TOTAL_ROWS }, (_, i) => {
    const pattern = requestPattern[i % requestPattern.length];
    const companyName = companyNames[i % companyNames.length];
    const senderName = ownerNames[i % ownerNames.length];

    return {
      id: String(i + 1),
      companyName,
      senderName,
      submittedAt: "2024-11-13",
      ...pattern,
      company: {
        name: companyName,
        logo: partnerLogo,
        commercialRegisterNumber: `2025733${pad(i, 4)}`,
        taxNumber: `3${pad(634634634643 + i, 14)}`,
        falLicenseNumber: `42000000${pad(i, 2)}`,
      },
      sender: {
        fullName: senderName,
        identityNumber: `1${pad(241242352 + i, 10)}`,
        phone: `05${pad(23423423 + i, 8)}`,
        email: `contact${i + 1}@company.com`,
      },
      attachments: [
        { id: "cr", label: "صورة السجل التجاري", sizeLabel: "1.6 Mb", url: "#" },
        { id: "tax", label: "الشهادة الضريبية", sizeLabel: "1.6 Mb", url: "#" },
        { id: "logo", label: "شعار الشركة", sizeLabel: "1.6 Mb", url: "#" },
      ],
    };
  });