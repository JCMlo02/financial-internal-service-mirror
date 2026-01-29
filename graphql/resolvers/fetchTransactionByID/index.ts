import { Transaction } from "./types";
import { db } from "../../helpers/db";
export const fetchTransactionByID = async (
  _parent: unknown,
  args: { input: { transaction_id: number } },
  _context: unknown,
  _info: unknown
): Promise<Transaction | null> => {
  const { transaction_id } = args.input;

  try {
    const [rows] = await db.query(
      "SELECT id, account_id, type, amount, category_id, description, timestamp FROM transactions WHERE id = ?",
      [transaction_id]
    );

    let result = rows[0];

    if (!result) {
      throw new Error("Transaction not found");
    }

    return result as Transaction;
  } catch (error) {
    console.error("Error fetching transaction by ID:", error);
    throw new Error("Could not fetch transaction");
  }
};
