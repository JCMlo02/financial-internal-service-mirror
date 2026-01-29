import { Context } from "../../context";
import { config } from "../../helpers/config";
import { UpdateTransactionInput } from "./types";

export const updateTransaction = async (
  parent: unknown,
  args: { input: UpdateTransactionInput },
  context: Context,
  info: unknown
): Promise<
  { transaction_id: number; message: string } | { message: string }
> => {
  const { user_id, transaction_id, amount, type, category_id, description } =
    args.input;
  try {
    const result = await fetch(`${config.API_BASE_URL}/transactions`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${context.token}`,
      },
      body: JSON.stringify({
        transaction_id,
        user_id,
        amount,
        type,
        category_id,
        description,
      }),
    });
    if (result.ok) {
      const data = await result.json();
      return {
        transaction_id: data?.transaction_id,
        message: data?.message,
      };
    } else {
      return { message: "Failed to update transaction" };
    }
  } catch (error) {
    console.error("Error updating transaction:", error);
    return { message: "Could not update transaction" };
  }
};
