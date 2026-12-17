export type Transaction = { id: string; date: string; description: string; credit?: number; debit?: number; balance: number };
export type WalletWithdrawal = { id: string; accountName: string; bankName: string; iban: string; amount: number; status: WalletStatus };
export type WalletInvoice = { id: string; number: string; date: string; paidAt: string; amount: number; status: WalletStatus };
export type WalletStatus = "paid" | "processing" | "cancelled";
export type Bill = { biller: string; billerCode: string; number: string; amount: number };
export type WithdrawRequest = { amount: number; bankName: string; beneficiaryName: string; iban: string; certificate: File };
