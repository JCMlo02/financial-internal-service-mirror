import { Context } from "../../context";
import { config } from "../../helpers/config";
import { DeleteTransactionInput } from "./types";

export const deleteTransaction = async (
  parent: unknown,
  args: { input: DeleteTransactionInput },
  context: Context,
  info: unknown
): Promise<
  { transaction_id: number; message: string } | { message: string }
> => {
  const { transaction_id, user_id } = args.input;
  try {
    const result = await fetch(`${config.API_BASE_URL}/transactions`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${context.token}`,
      },
      body: JSON.stringify({
        transaction_id,
        user_id,
      }),
    });
    if (result.ok) {
      const data = await result.json();
      return {
        transaction_id: data?.transaction_id,
        message: data?.message,
      };
    } else {
      return { message: "Failed to delete transaction" };
    }
  } catch (error) {
    console.error("Error deleting transaction:", error);
    return { message: "Could not delete transaction" };
  }
};
