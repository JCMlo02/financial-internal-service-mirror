export type Transaction = {
  id?: number;
  account_id?: number;
  amount?: number;
  type?: TransactionType;
  category_id?: number;
  description?: string;
  timestamp?: string;
};

enum TransactionType {
  CREDIT = "credit",
  DEBIT = "debit",
}
