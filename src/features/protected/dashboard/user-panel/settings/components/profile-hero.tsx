"use client";

import { Pencil, UserRound } from "lucide-react";

import { SafeImage } from "@/features/protected/dashboard/shared/components/safe-image";

type ProfileHeroProps = {
  coverUrl: string | null;
  avatarUrl: string | null;
  onPickCover: (file: File) => void;
  onPickAvatar: (file: File) => void;
};

const focusRing =
  "focus-within:ring-2 focus-within:ring-[#EEA820] focus-within:ring-offset-2";

/** Cover image with the avatar overlapping its bottom edge. */
export function ProfileHero({
  coverUrl,
  avatarUrl,
  onPickCover,
  onPickAvatar,
}: ProfileHeroProps) {
  return (
    // -mx cancels the page padding so the cover reaches both edges of the panel
    <div className="-mx-4 lg:-mx-6">
      <div className="relative h-40 overflow-hidden bg-[linear-gradient(110deg,#F5821F_0%,#27C4E8_22%,#F8C9DD_45%,#B65BE0_70%,#7A00D6_100%)]">
        <SafeImage
          src={coverUrl}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />

        <label
          className={`absolute bottom-6 left-6 inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-[#EEA820] px-4 text-sm font-medium text-white transition-opacity hover:opacity-90 sm:left-10 ${focusRing}`}
        >
          اختر صورة
          <Pencil size={16} />
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onPickCover(file);
              event.target.value = "";
            }}
          />
        </label>
      </div>

      <div className="px-6 sm:px-16">
        <div className="relative -mt-16 mb-6 size-32">
          <div className="size-full overflow-hidden rounded-full bg-gray-100 ring-4 ring-white">
            <SafeImage
              src={avatarUrl}
              alt="الصورة الشخصية"
              className="size-full object-cover"
              fallback={
                <span className="flex size-full items-center justify-center text-gray-400">
                  <UserRound size={56} />
                </span>
              }
            />
          </div>

          <label
            aria-label="تغيير الصورة الشخصية"
            className={`absolute -left-1 bottom-1 flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#EEA820] text-white shadow transition-opacity hover:opacity-90 ${focusRing}`}
          >
            <Pencil size={16} />
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) onPickAvatar(file);
                event.target.value = "";
              }}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
