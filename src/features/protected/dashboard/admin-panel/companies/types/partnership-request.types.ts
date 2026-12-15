import type { StaticImageData } from "next/image";

/** "rejected" is shown as "ملغي" in the UI (same as the Figma design). */
export type PartnershipRequestStatus = "new" | "accepted" | "rejected";

export type Supervisor = {
  id: string;
  name: string;
  avatar: StaticImageData;
};

/** A row in the "طلبات كن شريكا" table. */
export type PartnershipRequest = {
  id: string;
  companyName: string;
  senderName: string;
  supervisorId: string | null;
  /** ISO date (YYYY-MM-DD) */
  submittedAt: string;
  status: PartnershipRequestStatus;
  registeredInSoumtech: boolean;
};

export type PartnershipAttachment = {
  id: string;
  label: string;
  sizeLabel: string;
  /** TODO: real file URL from the backend */
  url: string;
};

/** Everything shown on the request details page. */
export type PartnershipRequestDetails = PartnershipRequest & {
  company: {
    name: string;
    logo?: StaticImageData;
    commercialRegisterNumber: string;
    taxNumber: string;
    falLicenseNumber: string;
  };
  sender: {
    fullName: string;
    identityNumber: string;
    phone: string;
    email: string;
  };
  attachments: PartnershipAttachment[];
};