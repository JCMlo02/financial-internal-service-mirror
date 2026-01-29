import { Context } from "../../context";
import { config } from "../../helpers/config";
import { CreateTransactionInput } from "./types";

export const createTransaction = async (
  parent: unknown,
  args: { input: CreateTransactionInput },
  context: Context,
  info: unknown
): Promise<
  { transaction_id: number; message: string } | { message: string }
> => {
  const { user_id, account_id, amount, category_id, type, description } =
    args.input;
  try {
    const result = await fetch(`${config.API_BASE_URL}/transactions/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${context.token}`,
      },
      body: JSON.stringify({
        user_id,
        account_id,
        type,
        amount,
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
      return { message: "Failed to create transaction" };
    }
  } catch (error) {
    console.error("Error creating transaction:", error);
    return { message: "Could not create transaction" };
  }
};
