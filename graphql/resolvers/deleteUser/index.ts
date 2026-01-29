import { Context } from "../../context";
import { config } from "../../helpers/config";
import { DeleteUserInput } from "./types";

export const deleteUser = async (
  parent: unknown,
  args: { input: DeleteUserInput },
  context: Context,
  info: unknown
): Promise<{ user_id: number; message: string } | { message: string }> => {
  const { user_id } = args.input;
  try {
    const result = await fetch(
      `${config.API_BASE_URL}/users/delete/${user_id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${context.token}`,
        },
      }
    );
    if (result.ok) {
      const data = await result.json();
      return {
        user_id: data?.user_id,
        message: data?.message,
      };
    } else {
      return { message: "Failed to delete user" };
    }
  } catch (error) {
    console.error("Error deleting user:", error);
    return { message: "Could not delete user" };
  }
};
