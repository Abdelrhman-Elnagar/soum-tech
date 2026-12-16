export type User = {
  id: string;
  firstName: string;
  fatherName: string;
  grandfatherName: string;
  familyName: string;
  phone: string;
  email: string;
  /** رقم بطاقة الأحوال / الإقامة */
  nationalId: string;
  /** YYYY-MM-DD */
  birthDate: string;
  /** YYYY-MM-DD */
  registeredAt: string;
  /** إجمالي الرصيد */
  balance: number;
  /** المبالغ المعلقة */
  pendingAmount: number;
  iban: string;
};

/** The fields the admin can change in "تعديل بيانات المستخدم". */
export type UserFormValues = Pick<
  User,
  | "firstName"
  | "fatherName"
  | "grandfatherName"
  | "familyName"
  | "phone"
  | "email"
  | "nationalId"
  | "birthDate"
>;

export type UsersFilters = {
  /** YYYY-MM-DD, empty = no lower bound */
  from: string;
  /** YYYY-MM-DD, empty = no upper bound */
  to: string;
};

export type MessageChannel = "sms" | "email" | "notification";

export type SendMessageInput = {
  channel: MessageChannel;
  userIds: string[];
  /** only for email / notification */
  subject?: string;
  message: string;
};

export type WithdrawBalanceInput = {
  userId: string;
  amount: number;
  bankName: string;
  beneficiaryName: string;
  iban: string;
  ibanFile: File;
};