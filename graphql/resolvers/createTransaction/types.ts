export type CreateTransactionInput = {
  user_id: number;
  account_id: number;
  amount: number;
  type: TransactionType; // e.g., "credit" | "debit" | matches Python enum
  category_id?: number;
  description?: string;
};

enum TransactionType {
  CREDIT = "credit",
  DEBIT = "debit",
}
