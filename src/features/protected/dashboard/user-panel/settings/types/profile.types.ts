export type UserProfile = {
  email: string;
  firstName: string;
  /** الاسم الثاني */
  secondName: string;
  /** رقم البريد */
  postalCode: string;
  /** كود المزاد */
  auctionCode: string;
  avatarUrl: string | null;
  coverUrl: string | null;
};

export type ProfileFormValues = Pick<
  UserProfile,
  "email" | "firstName" | "secondName" | "postalCode" | "auctionCode"
>;

/** The password is never loaded - empty means "keep the current one". */
export type ProfileFormState = ProfileFormValues & { password: string };

export type ProfileErrors = Partial<Record<keyof ProfileFormState, string>>;

export type UpdateProfileInput = ProfileFormState & {
  /** null = keep the current image */
  avatar: File | null;
  cover: File | null;
};
