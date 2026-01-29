import { db } from "../../helpers/db";
import { Transaction } from "./types";

export const fetchTransactionsByAccountID = async (
  parent: unknown,
  args: { input: { account_id: number } },
  context: unknown,
  info: unknown
): Promise<Transaction[]> => {
  const { account_id } = args.input;

  try {
    const [rows] = await db.query(
      "SELECT id, account_id, type, amount, category_id, description, timestamp FROM transactions WHERE account_id = ?",
      [account_id]
    );

    if (!rows) {
      throw new Error("No transactions found for this account");
    }

    return rows as Transaction[];
  } catch (error) {
    console.error("Error fetching transactions by account ID:", error);
    throw new Error("Could not fetch transactions");
  }
};
