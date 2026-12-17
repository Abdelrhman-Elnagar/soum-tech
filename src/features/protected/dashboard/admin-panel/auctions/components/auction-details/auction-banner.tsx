"use client";

import { useState } from "react";
import Image from "next/image";
import { SquarePen } from "lucide-react";

import bannerImage from "@/assets/images/auctions/auction-1.png";
import infathLogo from "@/assets/logos/infath-logo.svg";

import { updateAuctionName } from "../../services/auction-details-admin.service";

import { EditAuctionNameModal } from "./edit-auction-name-modal";

import type { AuctionDetails } from "../../types/auction-details.types";

type AuctionBannerProps = {
  details: AuctionDetails;
};

export function AuctionBanner({ details }: AuctionBannerProps) {
  const [title, setTitle] = useState(details.title);
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRename = async (name: string) => {
    setIsSubmitting(true);
    try {
      const response = await updateAuctionName(details.id, name);

      if (response.success) {
        setTitle(name);
        setIsEditing(false);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section
        aria-label={title}
        className="relative flex min-h-44 flex-wrap items-center gap-6 overflow-hidden rounded-2xl bg-[linear-gradient(to_left,#0B2A45,#1E5073)] px-6 py-8 sm:px-8"
      >
        {/* TODO: replace with the company image from the API */}
        <Image
          src={bannerImage}
          alt=""
          width={144}
          height={80}
          className="h-20 w-36 shrink-0 rounded-md object-cover"
        />

        <div className="min-w-0 flex-1 sm:text-center">
          <p className="text-sm font-medium text-white">{details.companyName}</p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{title}</h1>
        </div>

        {details.followsInfath && (
          <span className="absolute left-5 top-4 rounded-full bg-white px-3 py-1">
            <Image src={infathLogo} alt="انفاذ" height={22} className="h-[22px] w-auto" />
          </span>
        )}

        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="absolute bottom-5 left-5 inline-flex h-10 items-center gap-2 rounded-md bg-[#EEA820] px-4 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          تعديل الاسم
          <SquarePen size={16} />
        </button>
      </section>

      {isEditing && (
        <EditAuctionNameModal
          initialName={title}
          isLoading={isSubmitting}
          onConfirm={handleRename}
          onCancel={() => setIsEditing(false)}
        />
      )}
    </>
  );
}
