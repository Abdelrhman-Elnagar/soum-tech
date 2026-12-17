import { getProfile } from "../services/profile.service";

import { ProfileForm } from "./profile-form";

export async function SettingsPage() {
  const profile = await getProfile();

  return (
    <div>
      <h2 className="mb-6 px-2 text-2xl font-bold text-[#101D3A]">
        الملف الشخصي
      </h2>

      <ProfileForm profile={profile} />
    </div>
  );
}
