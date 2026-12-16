import type { User } from "../types/users.types";

/** "Abdularhman Alharbi" - the name shown in the table and the modals. */
export function getUserDisplayName(user: Pick<User, "firstName" | "familyName">) {
  return `${user.firstName} ${user.familyName}`.trim();
}

/** 200 -> 200.00 */
export function formatUserAmount(amount: number) {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}