export type FaqCategoryId =
  | "general"
  | "account"
  | "wallet"
  | "auctions"
  | "support";

export type FaqItem = {
  id: string;
  categoryId: FaqCategoryId;
  question: string;
  answer: string;
};