export type UpdateTransactionInput = {
  transaction_id: number;
  user_id: number;
  amount?: number;
  type?: string;
  category_id?: number;
  description?: string;
};
