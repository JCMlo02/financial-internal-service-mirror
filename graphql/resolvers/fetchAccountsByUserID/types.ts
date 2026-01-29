export type Account = {
  id: number;
  user_id: string;
  account_type: AccountType;
  balance: number;
  created_at: string;
};

enum AccountType {
  SAVINGS = "savings",
  CHECKING = "checking",
  CREDIT = "credit",
  INVESTMENT = "investment",
}
