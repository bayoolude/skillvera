import type { RequestHandler, Response } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "./auth.config.js";

export type AuthSession = NonNullable<
  Awaited<ReturnType<typeof auth.api.getSession>>
>;

const SESSION_LOCAL = "authSession";

export const requireAuthSession: RequestHandler = async (req, res, next) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      res.status(401).json({
        code: "UNAUTHORIZED",
        error: "Sign in to continue.",
      });
      return;
    }

    res.locals[SESSION_LOCAL] = session;
    next();
  } catch (error) {
    next(error);
  }
};

export function getAuthSession(res: Response) {
  return res.locals[SESSION_LOCAL] as AuthSession;
}
