import { profileMock } from "../data/profile.mock";

import type { UpdateProfileInput, UserProfile } from "../types/profile.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

export async function getProfile(): Promise<UserProfile> {
  return profileMock;
}

export async function updateProfile(
  input: UpdateProfileInput,
): Promise<{ success: boolean }> {
  // TODO: send as multipart/form-data (the images are files)
  console.log("Update profile:", {
    ...input,
    password: input.password ? "***" : "",
    avatar: input.avatar?.name ?? null,
    cover: input.cover?.name ?? null,
  });
  return { success: true };
}
