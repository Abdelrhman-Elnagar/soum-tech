import type { User } from "../types/users.types";

const TOTAL_USERS = 5830; // same count as the Figma "عدد المستخدمين (5830)"

const firstNames = ["Abdularhman", "Omar", "Asmaa", "Mohamed"];
const familyNames = ["Alharbi", "Alotaibi", "Alqahtani", "Alshehri"];

export const usersMock: User[] = Array.from({ length: TOTAL_USERS }, (_, i) => {
  const firstName = firstNames[i % firstNames.length];
  const day = String((i % 28) + 1).padStart(2, "0");
  const month = String((i % 12) + 1).padStart(2, "0");

  return {
    id: String(i + 1),
    firstName,
    fatherName: "Ahmed",
    grandfatherName: "Saleh",
    familyName: familyNames[i % familyNames.length],
    phone: `05${String(99999988 - i).padStart(8, "0")}`,
    email: `${firstName.toLowerCase()}${i + 1}@gmail.com`,
    nationalId: String(1000000000 + i * 37),
    birthDate: `199${i % 10}-${month}-${day}`,
    // newest first, like a real registrations list
    registeredAt: `2023-${month}-${day}`,
    balance: 200,
    pendingAmount: 200,
    iban: `SA${String(3252363464 + i).padStart(22, "0")}`,
  };
});