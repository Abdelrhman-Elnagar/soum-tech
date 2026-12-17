import { PROFILE_AVATAR_URL } from "../config/profile-images";

import type { DashboardUserSummary } from "../types/user-summary.types";

// Mock service - سيتم استبداله بالـ session + wallet APIs لاحقًا.
export async function getDashboardUserSummary(): Promise<DashboardUserSummary> {
  return {
    name: "محمد مصطفى",
    avatarUrl: PROFILE_AVATAR_URL,
    walletBalance: 23000,
  };
}
