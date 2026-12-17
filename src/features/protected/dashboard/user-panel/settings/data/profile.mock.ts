import {
  PROFILE_AVATAR_URL,
  PROFILE_COVER_URL,
} from "@/features/protected/dashboard/shared/config/profile-images";

import type { UserProfile } from "../types/profile.types";

export const profileMock: UserProfile = {
  email: "Abdo129@Gmail.com",
  firstName: "محمد خالد",
  secondName: "يوسف علي",
  postalCode: "31289123223",
  auctionCode: "82378121821",
  avatarUrl: PROFILE_AVATAR_URL,
  coverUrl: PROFILE_COVER_URL,
};
