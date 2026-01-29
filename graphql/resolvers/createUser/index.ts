import { Context } from "../../context";
import { config } from "../../helpers/config";
import { CreateUserInput } from "./types";

export const createUser = async (
  parent: unknown,
  args: { input: CreateUserInput },
  context: Context,
  info: unknown
): Promise<{ user_id: number; message: string } | { message: string }> => {
  const { name, email, password } = args.input;
  try {
    const result = await fetch(`${config.API_BASE_URL}/users/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${context.token}`,
      },
      body: JSON.stringify({ name, email, password }),
    });
    if (result.ok) {
      const data = await result.json();
      return {
        user_id: data?.user_id,
        message: data?.message,
      };
    } else {
      return { message: "Failed to create user" };
    }
  } catch (error) {
    console.error("Error creating user:", error);
    return { message: "Could not create user" };
  }
};
