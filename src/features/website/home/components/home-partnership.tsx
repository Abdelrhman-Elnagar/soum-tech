
"use client";

import { useState } from "react";

import { AuctionCompanies } from "@/features/website/partnership/components/partners-section";
import { PartnershipModal } from "@/features/website/partnership/components/partnership-modal";
import { PartnershipSuccessModal } from "@/features/website/partnership/components/partnership-success-modal";

import { submitPartnershipRequest } from "@/features/website/partnership/services/partnership.service";

import type { PartnershipFormValues } from "@/features/website/partnership/types/partnership.types";

export function HomePartnership() {
  const [isPartnershipOpen, setIsPartnershipOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const handleSubmit = async (values: PartnershipFormValues) => {
    const response = await submitPartnershipRequest(values);

    if (response.success) {
      setIsPartnershipOpen(false);
      setIsSuccessOpen(true);
    }
  };

  return (
    <>
      <AuctionCompanies
        onBecomePartner={() => setIsPartnershipOpen(true)}
      />

      <PartnershipModal
        isOpen={isPartnershipOpen}
        onClose={() => setIsPartnershipOpen(false)}
        onSubmit={handleSubmit}
      />

      <PartnershipSuccessModal
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
      />
    </>
  );
}
