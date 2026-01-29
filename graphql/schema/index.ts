import path from "path";
import { loadFilesSync } from "@graphql-tools/load-files";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { resolvers } from "../resolvers/resolvers";
import { createSchema } from "graphql-yoga";

const typeDefs = loadFilesSync(
  // if your .graphql files are under schema/, point there
  path.join(__dirname, "../resolvers/**/*.graphql"),
  { recursive: true }
);

if (!typeDefs || (Array.isArray(typeDefs) && typeDefs.length === 0)) {
  throw new Error(
    "No GraphQL typeDefs found. Ensure schema/*.graphql defines type Query."
  );
}

export const schema = makeExecutableSchema({
  typeDefs,
  resolvers,
});
