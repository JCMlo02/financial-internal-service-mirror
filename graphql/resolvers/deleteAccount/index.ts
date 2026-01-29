import { Context } from "../../context";
import { config } from "../../helpers/config";
import { DeleteAccountInput } from "./types";

export const deleteAccount = async (
  parent: unknown,
  args: { input: DeleteAccountInput },
  context: Context,
  info: unknown
): Promise<{ account_id: number; message: string } | { message: string }> => {
  const { user_id, account_id } = args.input;
  try {
    const result = await fetch(`${config.API_BASE_URL}/accounts/delete`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${context.token}`,
      },
      body: JSON.stringify({
        user_id,
        account_id,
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
        message: "Failed to delete account",
      };
    }
  } catch (error) {
    console.error("Error deleting account:", error);
    return {
      message: "Could not delete account",
    };
  }
};
