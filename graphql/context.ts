import jwt from "jsonwebtoken";
import { config } from "./helpers/config";
const authBaseUrl = config.API_BASE_URL;
export async function createContext({ request }) {
  const authHeader = request.headers.get("authorization");
  console.log("auth header", request.headers.get("authorization"));
  console.log("JWT_SECRET defined?", !!process.env.JWT_SECRET);
  /**
   * ----------------------------------
   * 1️⃣ JWT path (preferred)
   * ----------------------------------
   */
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];

    console.log(token);

    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET!);
      console.log(payload);
      return { token, user: payload };
    } catch {
      throw new Error("Invalid or expired token");
    }
  }

  /**
   * ----------------------------------
   * 2️⃣ Client credentials fallback
   * ----------------------------------
   */
  const clientKey = request.headers.get("x-client-key");
  const clientSecret = request.headers.get("x-client-secret");

  if (!clientKey || !clientSecret) {
    throw new Error("Unauthorized");
  }

  //Exchange client credentials for JWT
  const response = await fetch(`${authBaseUrl}auth/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      clientKey,
      clientSecret,
    }),
  });

  if (!response.ok) {
    throw new Error("Invalid client credentials");
  }

  const data = await response.json();

  /**
   * Python API issues token
   */
  const token = data.access_token;

  // local verification for safety
  const payload = jwt.verify(token, process.env.JWT_SECRET!);

  return {
    token,
    user: payload,
    issuedVia: "client-credentials",
  };
}
export type Context = Awaited<ReturnType<typeof createContext>>;
