import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getAuthBaseURL, getTrustedOrigins } from "../../config/origins.js";
import { mongoClient, mongoDatabase } from "../../database/connection.js";

export const auth = betterAuth({
  baseURL: getAuthBaseURL(),
  database: mongodbAdapter(mongoDatabase, {
    client: mongoClient,
  }),
  trustedOrigins: getTrustedOrigins(),
  emailAndPassword: {
    enabled: true,
  },
});
