import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getAuthBaseURL, getTrustedOrigins } from "../../config/origins.js";
import { mongoClient, mongoDatabase } from "../../database/connection.js";
import {
  sendOrientationEmail,
  sendVerificationEmail,
} from "../email/index.js";

export const auth = betterAuth({
  baseURL: getAuthBaseURL(),
  database: mongodbAdapter(mongoDatabase, {
    client: mongoClient,
  }),
  trustedOrigins: getTrustedOrigins(),
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      sendVerificationEmail({
        name: user.name,
        to: user.email,
        url,
      });
    },
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    expiresIn: 60 * 60,
    afterEmailVerification: async (user) => {
      try {
        sendOrientationEmail({
          name: user.name,
          to: user.email,
        });
      } catch (error) {
        console.error("Could not schedule the orientation email", error);
      }
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
});
