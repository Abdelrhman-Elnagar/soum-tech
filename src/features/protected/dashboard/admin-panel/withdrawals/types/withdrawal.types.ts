/** completed = تم السحب, pending = بانتظار التحويل, rejected = مرفوض */
export type WithdrawalStatus = "completed" | "pending" | "rejected";

export type Withdrawal = {
  id: string;
  accountName: string;
  bankName: string;
  iban: string;
  amount: number;
  status: WithdrawalStatus;
};