import { Router, type Express } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth.config";
import { getCurrentUser } from "./auth.controller";

export function registerBetterAuthRoutes(app: Express) {
  app.all("/api/auth/*splat", toNodeHandler(auth));
}

export const authRoutes = Router();

authRoutes.get("/me", getCurrentUser);
