import { db } from "../../helpers/db";
import { Account } from "./types";
import type { RowDataPacket } from "mysql2/promise";
import { Context } from "../../context";

export const fetchAccountById = async (
  _parent: unknown,
  args: { input: { account_id: number; user_id: number } },
  _context: Context,
  _info: unknown
): Promise<Account> => {
  // Ensure numeric inputs (in case GraphQL/input gives strings)
  const accountId = Number(args.input.account_id);
  const userId = Number(args.input.user_id);

  const [rows] = await db.query<RowDataPacket[]>(
    `
    SELECT
      id           AS id,
      user_id      AS user_id,
      account_type AS account_type,
      balance      AS balance,
      created_at   AS created_at
    FROM accounts
    WHERE id = ? AND user_id = ?
    LIMIT 1
    `,
    [accountId, userId]
  );
  console.log(rows);
  const result = rows[0];
  if (!result) {
    throw new Error("Account not found");
  }

  return result as Account;
};
