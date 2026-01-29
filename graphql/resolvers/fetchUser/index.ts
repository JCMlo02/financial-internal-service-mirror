import { db } from "../../helpers/db";
import { User } from "./types";
export const fetchUser = async (
  parent,
  args: {
    input: {
      id?: number;
      email?: string;
    };
  },
  context,
  info
): Promise<User> => {
  const { id, email } = args.input;
  if (!id && !email) {
    throw new Error("Either user_id or email must be provided");
  }

  const query = id
    ? "SELECT * FROM users WHERE id = ?"
    : "SELECT * FROM users WHERE email = ?";
  const value = id || email;

  const [rows] = await db.query(query, [value]);

  let result = rows[0];

  if (!result) {
    throw new Error("User not found");
  }

  return result;
};
