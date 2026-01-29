import { Context } from "../../context";
import { config } from "../../helpers/config";
import { AccountInput } from "./types";

export const createAccount = async (
  parent: unknown,
  args: { input: AccountInput },
  context: Context,
  info: unknown
): Promise<{ account_id: number; message: string } | { message: string }> => {
  const { type, user_id } = args.input;
  try {
    const result = await fetch(`${config.API_BASE_URL}/accounts/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${context.token}`,
      },
      body: JSON.stringify({
        type,
        user_id,
      }),
    });
    if (result.ok) {
      const data = await result.json();
      return {
        account_id: data?.account_id,
        message: data?.message,
      };
    } else {
      return {
        message: "Failed to create account",
      };
    }
  } catch (error) {
    console.error("Error creating account:", error);
    return {
      message: "Could not create account",
    };
  }
};
