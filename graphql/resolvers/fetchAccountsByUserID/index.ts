import { db } from "../../helpers/db";
import { Account } from "./types";
export const fetchAccountsByUserID = async (
  parent,
  args: {
    input: {
      user_id: number;
    };
  },
  context,
  info
): Promise<Account[]> => {
  try {
    const { user_id } = args.input;
    const [rows] = await db.query(
      "SELECT id, user_id, account_type, balance, created_at FROM accounts WHERE user_id = ?",
      [user_id]
    );
    if (!rows) {
      throw new Error("No accounts found for this user");
    }
    return rows as Account[];
  } catch (error) {
    console.error("Error fetching accounts by user ID:", error);
    throw new Error("Could not fetch accounts");
  }
};
