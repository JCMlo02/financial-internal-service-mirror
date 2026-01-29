export type AccountInput = {
  type: AccountType;
  user_id: Number;
};

enum AccountType {
  SAVINGS = "savings",
  CHECKING = "checking",
  CREDIT = "credit",
  INVESTMENT = "investment",
}
