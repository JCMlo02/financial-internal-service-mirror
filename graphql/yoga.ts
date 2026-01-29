import { createYoga } from "graphql-yoga";
import { schema } from "./schema";
import { createContext } from "./context";

export const yoga = createYoga({
  schema,
  context: createContext,
});

export async function graphqlHandler(event: any, lambdaContext: any) {
  const host = event.headers?.Host || event.headers?.host || "localhost";
  const protocol =
    event.headers?.["X-Forwarded-Proto"] ||
    event.headers?.["x-forwarded-proto"] ||
    "http";

  const path =
    event.requestContext?.http?.path ??
    event.rawPath ??
    event.path ??
    "/graphql";

  const search = new URLSearchParams(
    (event.queryStringParameters as Record<string, string>) || {}
  ).toString();

  const urlStr = `${protocol}://${host}${path}${search ? `?${search}` : ""}`;

  const response = await yoga.fetch(
    new URL(urlStr),
    {
      method: event.requestContext?.http?.method ?? event.httpMethod ?? "POST",
      headers: event.headers as HeadersInit,
      body: event.body
        ? Buffer.from(event.body, event.isBase64Encoded ? "base64" : "utf8")
        : undefined,
    },
    { event, context: lambdaContext } as any // matches your createContext signature
  );

  const responseHeaders = Object.fromEntries(response.headers.entries());

  return {
    statusCode: response.status,
    headers: responseHeaders,
    body: await response.text(),
  };
}
