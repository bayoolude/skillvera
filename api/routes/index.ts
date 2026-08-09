import { Router } from "express";
import { authRoutes } from "./auth/index.js";
import { helloRoutes } from "./hello/index.js";

export { registerBetterAuthRoutes } from "./auth/index.js";
export { healthRoutes } from "./health/index.js";

export const apiRoutes = Router();

apiRoutes.use(authRoutes);
apiRoutes.use(helloRoutes);
