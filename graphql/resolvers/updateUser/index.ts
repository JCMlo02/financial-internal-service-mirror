import { Context } from "../../context";
import { config } from "../../helpers/config";
import { UpdateUserInput } from "./types";

export const updateUser = async (
  parent: unknown,
  args: { input: UpdateUserInput },
  context: Context,
  info: unknown
): Promise<{ user_id: number; message: string } | { message: string }> => {
  try {
    const result = await fetch(
      `${config.API_BASE_URL}/users/update/${args.input.user_id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${context.token}`,
        },
        body: JSON.stringify(args.input),
      }
    );
    if (result.ok) {
      const data = await result.json();
      return {
        user_id: data?.user_id,
        message: data?.message,
      };
    } else {
      return { message: "Failed to update user" };
    }
  } catch (error) {
    console.error("Error updating user:", error);
    return { message: "Could not update user" };
  }
};
